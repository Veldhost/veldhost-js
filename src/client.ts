import { VeldhostError, VeldhostTimeoutError } from './errors.js';
import { IDEMPOTENT } from './idempotent.js';
import type { components } from './schema.js';
import type { CallOptions, HttpMethod, ItemOf, Operation, OptionsArg, PagedPath, PathsWith, ResponseOf } from './types.js';

type Schemas = components['schemas'];

export interface VeldhostOptions {
  /** A personal API token (`mpc_…`), or an Email API key (`vmk_…`) for `/mail-api`. */
  token: string;
  baseUrl?: string;
  /** Extra attempts after a rate limit, a network failure or a 502/503/504. Default 2. */
  maxRetries?: number;
  fetch?: typeof globalThis.fetch;
}

export interface WaitOptions {
  /** Give up after this long. Default 15 minutes. */
  timeoutMs?: number;
  /** Time between checks. */
  intervalMs?: number;
  signal?: AbortSignal | undefined;
}

interface RawOptions extends CallOptions {
  path?: Record<string, string | number>;
  query?: Record<string, unknown>;
  body?: unknown;
}

const IN_PROGRESS: ReadonlySet<string> = new Set(['queued', 'running']);

export class Veldhost {
  readonly #token: string;
  readonly #baseUrl: string;
  readonly #maxRetries: number;
  readonly #fetch: typeof globalThis.fetch;

  constructor(options: VeldhostOptions) {
    if (!options.token) throw new TypeError('veldhost: a token is required');
    this.#token = options.token;
    this.#baseUrl = (options.baseUrl ?? 'https://manage.veldhost.eu/api/v1').replace(/\/+$/, '');
    this.#maxRetries = options.maxRetries ?? 2;
    this.#fetch = options.fetch ?? globalThis.fetch.bind(globalThis);
  }

  get<P extends PathsWith<'get'>>(path: P, ...[options]: OptionsArg<Operation<'get', P>>): Promise<ResponseOf<Operation<'get', P>>> {
    return this.#send('get', path, options as RawOptions);
  }

  post<P extends PathsWith<'post'>>(path: P, ...[options]: OptionsArg<Operation<'post', P>>): Promise<ResponseOf<Operation<'post', P>>> {
    return this.#send('post', path, options as RawOptions);
  }

  put<P extends PathsWith<'put'>>(path: P, ...[options]: OptionsArg<Operation<'put', P>>): Promise<ResponseOf<Operation<'put', P>>> {
    return this.#send('put', path, options as RawOptions);
  }

  patch<P extends PathsWith<'patch'>>(path: P, ...[options]: OptionsArg<Operation<'patch', P>>): Promise<ResponseOf<Operation<'patch', P>>> {
    return this.#send('patch', path, options as RawOptions);
  }

  delete<P extends PathsWith<'delete'>>(path: P, ...[options]: OptionsArg<Operation<'delete', P>>): Promise<ResponseOf<Operation<'delete', P>>> {
    return this.#send('delete', path, options as RawOptions);
  }

  /** Every item of a list endpoint, fetching pages as you iterate. */
  async *paginate<P extends PagedPath>(
    path: P,
    ...[options]: OptionsArg<Operation<'get', P>>
  ): AsyncGenerator<ItemOf<ResponseOf<Operation<'get', P>>>, void, undefined> {
    const raw = (options ?? {}) as RawOptions;
    let query = raw.query ?? {};
    for (;;) {
      const page: Record<string, unknown> = await this.#send('get', path, { ...raw, query });
      const items = Object.entries(page).find(([key, value]) => key !== 'meta' && Array.isArray(value));
      yield* (items?.[1] ?? []) as ItemOf<ResponseOf<Operation<'get', P>>>[];
      const meta = page['meta'] as Schemas['PageMeta'];
      if (!meta.has_more) return;
      query = { ...query, cursor: meta.next_cursor };
    }
  }

  /**
   * Deploy a site from its git repository and wait for the outcome. Resolves
   * with the deploy whatever its result: check `status` for `success`,
   * `failed`, `discarded` or `awaiting_approval`.
   */
  async deployAndWait(slug: string, options: WaitOptions & { ref?: string | undefined } = {}): Promise<Schemas['Deploy']> {
    const { ref, ...wait } = options;
    const { signal } = wait;
    const recent = async () => (await this.get('/sites/{slug}/deploys', { path: { slug }, query: { limit: 20 }, signal })).deploys ?? [];

    // The queue call names no deploy id: ours is the first new one after it.
    const before = await recent();
    const newestBefore = Math.max(0, ...before.map((deploy) => deploy.id));
    const queued = await this.post('/sites/{slug}/deploy', { path: { slug }, body: ref === undefined ? {} : { ref }, signal });
    let running: number | undefined;
    if (queued.status === 'already_queued') {
      if (ref !== undefined) throw new Error(`veldhost: another deploy of ${slug} is already queued, so ${ref} was not deployed`);
      running = before.find((deploy) => IN_PROGRESS.has(deploy.status))?.id;
    }

    return poll(`deploy of ${slug}`, { intervalMs: 5_000, ...wait }, async () => {
      const deploy = (await recent()).filter(({ id }) => (running === undefined ? id > newestBefore : id === running)).at(-1);
      return deploy && !IN_PROGRESS.has(deploy.status) ? deploy : undefined;
    });
  }

  /** Run one SQL statement and wait for its rows. A failed query rejects. */
  async query(
    databaseId: number,
    sql: string,
    options: WaitOptions & { limit?: number; mode?: 'ro' | 'rw' } = {},
  ): Promise<Schemas['DataRun']> {
    const { limit, mode, ...wait } = options;
    const { signal } = wait;
    let { run } = await this.post('/data/query', {
      body: { database_id: databaseId, sql, ...(limit !== undefined && { limit }), ...(mode !== undefined && { mode }) },
      signal,
    });
    if (IN_PROGRESS.has(run.status)) {
      const { id } = run;
      run = await poll(`query ${id}`, { intervalMs: 1_000, ...wait }, async () => {
        const next = (await this.get('/data/runs/{id}', { path: { id }, signal })).run;
        return IN_PROGRESS.has(next.status) ? undefined : next;
      });
    }
    if (run.status !== 'succeeded') throw new Error(`veldhost: query ${run.status}: ${run.error ?? 'no message'}`);
    return run;
  }

  /** Wait for a job or pipeline run to settle, whatever its result. */
  waitForRun(id: number, options: WaitOptions = {}): Promise<Schemas['JobRun']> {
    return poll(`run ${id}`, { intervalMs: 5_000, ...options }, async () => {
      const { run } = await this.get('/jobs/runs/{id}', { path: { id }, signal: options.signal });
      return IN_PROGRESS.has(run.status) ? undefined : run;
    });
  }

  async #send<T>(method: HttpMethod, template: string, options: RawOptions = {}): Promise<T> {
    const { path = {}, query = {}, body, idempotencyKey, signal } = options;
    const pathname = template.replace(/\{(\w+)\}/g, (_, name: string) => {
      const value = path[name];
      if (value === undefined || value === '') throw new TypeError(`veldhost: missing path parameter "${name}"`);
      return encodeURIComponent(value);
    });
    const url = new URL(this.#baseUrl + pathname);
    for (const [name, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) url.searchParams.set(name, String(value));
    }

    const verb = method.toUpperCase();
    const idempotent = IDEMPOTENT.has(`${verb} ${template}`);
    const headers: Record<string, string> = { Accept: 'application/json', Authorization: `Bearer ${this.#token}` };
    const init: RequestInit = { method: verb, headers, signal: signal ?? null };
    if (idempotent) headers['Idempotency-Key'] = idempotencyKey ?? crypto.randomUUID();
    if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(body);
    }
    // Without a key, repeating a write that may have landed could do it twice.
    const repeatable = method === 'get' || idempotent;

    for (let attempt = 0; ; attempt++) {
      const last = attempt >= this.#maxRetries;
      let response: Response;
      try {
        response = await this.#fetch(url, init);
      } catch (error) {
        if (last || !repeatable || signal?.aborted) throw error;
        await sleep(backoff(attempt), signal);
        continue;
      }
      if (response.ok) return (await read(response)) as T;

      const error = await toError(response);
      const transient = [502, 503, 504].includes(response.status) || error.type === 'idempotency_in_progress';
      if (last || !(response.status === 429 || (repeatable && transient))) throw error;
      const retryAfter = Number(response.headers.get('Retry-After'));
      await sleep(retryAfter > 0 ? retryAfter * 1_000 : backoff(attempt), signal);
    }
  }
}

async function poll<T>(
  what: string,
  { timeoutMs = 900_000, intervalMs, signal }: WaitOptions & { intervalMs: number },
  check: () => Promise<T | undefined>,
): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const result = await check();
    if (result !== undefined) return result;
    if (Date.now() + intervalMs > deadline) throw new VeldhostTimeoutError(`veldhost: ${what} did not finish within ${timeoutMs} ms`);
    await sleep(intervalMs, signal);
  }
}

function backoff(attempt: number): number {
  return 500 * 2 ** attempt * (0.5 + Math.random() / 2);
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal?.throwIfAborted();
    const abort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', abort, { once: true });
  });
}

function read(response: Response): Promise<unknown> {
  const type = response.headers.get('Content-Type') ?? '';
  if (type.includes('json')) return response.json();
  return type.startsWith('text/') ? response.text() : response.arrayBuffer();
}

async function toError(response: Response): Promise<VeldhostError> {
  const text = await response.text();
  let body: unknown = text;
  try {
    body = JSON.parse(text);
  } catch {
    // A proxy in between may answer HTML; keep it as text.
  }
  const error = (body as Partial<Schemas['Error']> | null)?.error;
  return new VeldhostError(
    error?.message ?? `HTTP ${response.status}`,
    response.status,
    error?.type ?? 'unknown',
    error?.request_id ?? response.headers.get('X-Request-Id'),
    error?.details ?? {},
    body,
  );
}
