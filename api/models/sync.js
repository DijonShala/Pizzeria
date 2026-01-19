// api/models/sync.js
import { sequelize } from './db.js';
import User from './User.js';
import Pizza from './Pizza.js';

export const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('All models synchronized');
  } catch (err) {
    console.error('Sync failed:', err);
    process.exit(1);
  }
};
