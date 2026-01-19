import { DataTypes } from 'sequelize';
import { sequelize } from './db.js';

const Pizza = sequelize.define(
  'Pizza',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: 'pizzas',
    timestamps: false,
  }
);

export default Pizza;
