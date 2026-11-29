import { getDb } from '../server/models/index.ts';

const db = getDb();

try {
  await db.sequelize.authenticate();
  console.log('Connection verified. No data changed.');
} catch {
  console.error(
    'Connection failed. Check host, port, credentials, TLS and network allowlist.',
  );
  process.exitCode = 1;
} finally {
  await db.sequelize.close();
}
