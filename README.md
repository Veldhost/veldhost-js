# veldhost SDK for TypeScript and JavaScript

[veldhost](https://veldhost.eu) is a managed web hosting company based in Enschede, the Netherlands. It hosts websites, business email, DNS and databases for small and medium businesses, agencies and developers, on servers it operates itself in the EU.

This is the official client for the [veldhost API](https://veldhost.eu/docs/api-reference). Every endpoint is typed from the API's OpenAPI document, and the package has no runtime dependencies.

> **Not on npm yet.** The first release is on its way. Until this notice is gone, do not install a package with this name from npm: it is not ours.

Needs Node.js 20 or newer. Create a token under **Settings → Developer → API & MCP** ([how](https://veldhost.eu/docs/api-authentication)) and keep it on the server: never ship it in front-end code.

```ts
import { Veldhost } from '@veldhost/sdk';

const veldhost = new Veldhost({ token: process.env.VELDHOST_TOKEN! });

const { sites } = await veldhost.get('/sites');
```

## Hosting: deploy and check a site

```ts
const deploy = await veldhost.deployAndWait('my-shop', { ref: 'main' });
console.log(deploy.status); // success, failed, discarded or awaiting_approval

const health = await veldhost.get('/sites/{slug}/health', { path: { slug: 'my-shop' } });
```

## DNS

```ts
for await (const record of veldhost.paginate('/dns/{zone}/records', { path: { zone: 'example.com' } })) {
  console.log(record);
}
```

## Data warehouse: run SQL

Every plan includes a [SQL data warehouse](https://veldhost.eu/data). The token needs the `data` scope.

```ts
const run = await veldhost.query(12, 'SELECT status, COUNT(*) FROM orders GROUP BY status');
console.log(run.columns, run.rows);

const { run: pipeline } = await veldhost.post('/pipelines/{id}/run', { path: { id: 3 } });
console.log((await veldhost.waitForRun(pipeline.id)).status);
```

## Any endpoint

`get`, `post`, `put`, `patch` and `delete` take a path from the [API reference](https://veldhost.eu/docs/api-reference), with `path`, `query` and `body` checked by TypeScript. `paginate` iterates over any list endpoint.

## Errors and retries

A 4xx or 5xx answer throws a `VeldhostError` with `status`, `type`, `details` and `requestId`.

Rate limits are retried after the time the API asks for. Network failures and 502, 503 and 504 answers are retried for reads, and for writes that take an idempotency key, which the client sends for you. Other writes are never repeated. Set `maxRetries: 0` to turn retries off.

## AI assistants

To let Claude, ChatGPT or Cursor manage your hosting, you do not need this package: [connect them to the veldhost MCP server](https://veldhost.eu/docs/connect-ai-assistant).

## Development

```sh
npm install
npm run generate   # rebuild the types from openapi.json; add -- --fetch to refresh it
npm test
```

The SDK is at 0.x: minor versions may change its own interface. The API itself is versioned separately and stays compatible within v1.

Questions: [info@veldhost.eu](mailto:info@veldhost.eu). Security reports: [security@veldhost.eu](mailto:security@veldhost.eu). MIT licence.
