import { getDb } from '../server/models/index.ts';

const db = getDb();

try {
  await db.sequelize.authenticate();
  const tables = await db.sequelize.getQueryInterface().showAllTables();
  if (tables.length > 0) {
    throw new Error(
      'Safety stop: target database is not empty. Use a dedicated empty schema. This script never alters or deletes existing tables.',
    );
  }
  await db.sequelize.sync({ force: false, alter: false });
  console.log('Initial tables created in the dedicated schema.');
} catch {
  console.error(
    'Migration did not complete. Verify a dedicated EMPTY schema, credentials, network and TLS. No destructive migration was requested.',
  );
  process.exitCode = 1;
} finally {
  await db.sequelize.close();
}
