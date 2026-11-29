import { PRODUCTS } from '../helpers/catalog/catalog.seed.ts';
import { getDb } from '../server/models/index.ts';

const db = getDb();

try {
  await db.sequelize.authenticate();
  await db.sequelize.transaction(async (transaction) => {
    for (const product of PRODUCTS) {
      await db.Product.findOrCreate({
        where: { slug: product.slug },
        defaults: {
          ...product,
        },
        transaction,
      });
    }
  });
  console.log('Sample catalog added. Existing records were not overwritten.');
} catch {
  console.error(
    'Seed failed. Check database settings and run the initial migration first.',
  );
  process.exitCode = 1;
} finally {
  await db.sequelize.close();
}
