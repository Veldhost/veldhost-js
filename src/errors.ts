import type { components } from './schema.js';

export type ErrorType = components['schemas']['Error']['error']['type'];

/** Any 4xx/5xx answer from the API. */
export class VeldhostError extends Error {
  override readonly name = 'VeldhostError';

  constructor(
    message: string,
    readonly status: number,
    /** Stable, machine-readable class, e.g. `not_found`; some endpoints add their own. */
    readonly type: ErrorType | (string & {}),
    /** Quote this to support. */
    readonly requestId: string | null,
    /** Field errors on a 422. */
    readonly details: Record<string, string[]>,
    /** The whole answer, for fields such as `continue_url`. */
    readonly body: unknown,
  ) {
    super(message);
  }
}

/** A wait gave up; the work itself may still finish. */
export class VeldhostTimeoutError extends Error {
  override readonly name = 'VeldhostTimeoutError';
}
