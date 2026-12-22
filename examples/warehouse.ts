// VELDHOST_TOKEN=mpc_… node examples/warehouse.ts   (scopes: read, data)
import { Veldhost } from '@veldhost/sdk';

const veldhost = new Veldhost({ token: process.env['VELDHOST_TOKEN'] ?? '' });
for await (const database of veldhost.paginate('/data/databases')) {
  if (!database.can_query) continue;
  const run = await veldhost.query(database.id, 'SELECT version()');
  console.log(database.name, run.rows);
}
