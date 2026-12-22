// Regenerates src/schema.ts and src/idempotent.ts from the API's OpenAPI
// document. `--fetch` first refreshes openapi.json from the live API.
import { readFile, writeFile } from 'node:fs/promises';
import openapiTS, { astToString } from 'openapi-typescript';

if (process.argv.includes('--fetch')) {
  const response = await fetch('https://veldhost.eu/api/v1/openapi.json');
  if (!response.ok) throw new Error(`OpenAPI document: HTTP ${response.status}`);
  await writeFile('openapi.json', `${JSON.stringify(await response.json(), null, 2)}\n`);
}

const spec = JSON.parse(await readFile('openapi.json', 'utf8'));
const header = '// Generated from openapi.json by `npm run generate`. Do not edit.\n';

// An object without declared fields is free-form. openapi-typescript would type
// it as an object that must stay empty.
const free = JSON.parse(JSON.stringify(spec), (_, node) =>
  node !== null && [node.type].flat().includes('object') && !node.properties && !node.additionalProperties
    ? { ...node, additionalProperties: true }
    : node,
);
// A field with a default stays optional: the server fills it in.
await writeFile('src/schema.ts', header + astToString(await openapiTS(free, { defaultNonNullable: false })));

const idempotent = Object.entries(spec.paths).flatMap(([path, methods]) =>
  Object.entries(methods)
    .filter(([, op]) => op.parameters?.some((p) => p.$ref === '#/components/parameters/IdempotencyKey'))
    .map(([method]) => `${method.toUpperCase()} ${path}`),
);
await writeFile(
  'src/idempotent.ts',
  `${header}/** Writes that accept an Idempotency-Key, so they are safe to retry. */\nexport const IDEMPOTENT: ReadonlySet<string> = new Set(${JSON.stringify(idempotent, null, 2)});\n`,
);
