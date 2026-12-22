// VELDHOST_TOKEN=mpc_… node examples/deploy.ts my-shop main   (scopes: read, deploy)
import { Veldhost } from '@veldhost/sdk';

const [slug, ref] = process.argv.slice(2);
if (!slug) throw new Error('usage: deploy.ts <site> [ref]');

const veldhost = new Veldhost({ token: process.env['VELDHOST_TOKEN'] ?? '' });
const deploy = await veldhost.deployAndWait(slug, { ref });
console.log(`${slug}: ${deploy.status} (${deploy.commit ?? 'no commit'})`);
process.exitCode = deploy.status === 'failed' ? 1 : 0;
