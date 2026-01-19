import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();
// Ensure NODE_ENV is defined
const isProduction = process.env.NODE_ENV === 'production';

// Force port and password as strings
const dbUser = String(process.env.DB_USER || '');
const dbPassword = String(process.env.DB_PASSWORD || '');
const dbHost = process.env.DB_HOST || 'localhost';
const dbDatabase = process.env.DB_DATABASE || '';
const dbPort = Number(process.env.DB_PORT || 5432);

if (!dbUser || !dbPassword || !dbDatabase) {
  console.error('❌ Missing DB environment variables. Check .env');
  process.exit(1);
}

export const sequelize = new Sequelize(dbDatabase, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'postgres',
  logging: false,
  dialectOptions: isProduction
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
});

// Test connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected via Sequelize');
  } catch (error) {
    console.error('❌ Unable to connect to DB:', error);
    process.exit(1);
  }
})();
