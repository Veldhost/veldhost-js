import type { components } from './schema.js';

export { Veldhost } from './client.js';
export type { VeldhostOptions, WaitOptions } from './client.js';
export { VeldhostError, VeldhostTimeoutError } from './errors.js';
export type { ErrorType } from './errors.js';
export type { paths } from './schema.js';

/** The API's models by name, e.g. `Schemas['Site']`. */
export type Schemas = components['schemas'];
