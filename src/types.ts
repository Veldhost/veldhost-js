import type { paths } from './schema.js';

export type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

/** Paths that support a method. */
export type PathsWith<M extends HttpMethod> = {
  [P in keyof paths]: paths[P] extends { [K in M]: { responses: unknown } } ? P : never;
}[keyof paths];

export type Operation<M extends HttpMethod, P extends PathsWith<M>> = paths[P] extends { [K in M]: infer Op } ? Op : never;

type PathParams<Op> = Op extends { parameters: { path: infer T } } ? { path: T } : { path?: undefined };

type QueryParams<Op> = Op extends { parameters: { query: infer T } }
  ? { query: T }
  : Op extends { parameters: { query?: infer T } }
    ? { query?: T }
    : { query?: undefined };

type Body<Op> = Op extends { requestBody: { content: { 'application/json': infer T } } }
  ? { body: T }
  : Op extends { requestBody?: { content: { 'application/json': infer T } } }
    ? { body?: T }
    : { body?: undefined };

export interface CallOptions {
  /** Replaces the key the client would generate for a write. */
  idempotencyKey?: string;
  signal?: AbortSignal | undefined;
}

export type RequestOptions<Op> = PathParams<Op> & QueryParams<Op> & Body<Op> & CallOptions;

/** The options argument, optional when nothing in it is required. */
export type OptionsArg<Op> = {} extends RequestOptions<Op> ? [options?: RequestOptions<Op>] : [options: RequestOptions<Op>];

type Content<R> = R extends { content: infer C }
  ? C extends { 'application/json': infer T }
    ? T
    : C extends { 'text/plain': unknown }
      ? string
      : ArrayBuffer
  : never;

/** What a successful call returns. */
export type ResponseOf<Op> = Op extends { responses: infer R }
  ? { [S in keyof R]: S extends 200 | 201 | 202 ? Content<R[S]> : never }[keyof R]
  : never;

/** GET paths that answer a page: `{ <items>: [...], meta }`. */
export type PagedPath = {
  [P in PathsWith<'get'>]: ResponseOf<Operation<'get', P>> extends { meta: { next_cursor: string | null } } ? P : never;
}[PathsWith<'get'>];

/** The item type of a page. */
export type ItemOf<Page> = {
  [K in Exclude<keyof Page, 'meta'>]-?: NonNullable<Page[K]> extends readonly (infer T)[] ? T : never;
}[Exclude<keyof Page, 'meta'>];
