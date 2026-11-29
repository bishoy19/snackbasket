import { Sequelize } from 'sequelize';
import { AppError } from '../utils/errors.ts';

/** Returns true when required database environment variables are present. */
export function isDbConfigured(): boolean {
  return Boolean(
    process.env.DB_HOST &&
      process.env.DB_NAME &&
      process.env.DB_USER &&
      process.env.DB_PASSWORD,
  );
}

/** Creates a configured Sequelize instance for MySQL / TiDB with TLS support. */
export function createSequelizeConnection(): Sequelize {
  if (!isDbConfigured()) {
    throw new AppError(
      'Database is not configured. Preview browsing is available; orders and accounts are disabled.',
      503,
    );
  }

  const ssl =
    process.env.DB_SSL === 'true'
      ? {
          minVersion: 'TLSv1.2',
          rejectUnauthorized: true,
          ...(process.env.DB_SSL_CA
            ? { ca: process.env.DB_SSL_CA.replace(/\\n/g, '\n') }
            : {}),
        }
      : undefined;

  return new Sequelize(
    process.env.DB_NAME as string,
    process.env.DB_USER as string,
    process.env.DB_PASSWORD as string,
    {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 4000),
      dialect: 'mysql',
      logging: false,
      dialectOptions: {
        ...(ssl ? { ssl } : {}),
      },
      pool: { max: 5, min: 0, idle: 10000 },
      define: { timestamps: true },
    },
  );
}
