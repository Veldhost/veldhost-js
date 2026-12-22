// Compile-time checks only (npm run typecheck).
import { Veldhost, type Schemas } from '@veldhost/sdk';

const veldhost = new Veldhost({ token: 'mpc_test' });

export async function typed(): Promise<void> {
  const { sites } = await veldhost.get('/sites');
  const first: Schemas['Site'] | undefined = sites[0];
  void first;
  for await (const zone of veldhost.paginate('/dns')) {
    const typedZone: Schemas['DnsZone'] = zone;
    void typedZone;
  }
  const zoneFile: string = await veldhost.get('/dns/{zone}/export', { path: { zone: 'example.com' } });
  void zoneFile;

  // Free-form objects take any field.
  await veldhost.post('/dashboards/{uid}/panels', {
    path: { uid: 'abcdefghijkl' },
    body: { type: 'stat', title: 'Orders', database_id: 1, sql: 'SELECT 1', options: { unit: 'eur' } },
  });

  // @ts-expect-error unknown path
  await veldhost.get('/nope');
  // @ts-expect-error the slug is required
  await veldhost.get('/sites/{slug}/health');
  // @ts-expect-error DELETE is not supported here
  await veldhost.delete('/sites');
  // @ts-expect-error not a paged endpoint
  veldhost.paginate('/account/team');
}
