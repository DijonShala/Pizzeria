import { DataTypes, Model } from 'sequelize';
import { sequelize } from './db.js';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

class User extends Model {
  setPassword(password) {
    this.salt = crypto.randomBytes(16).toString('hex');
    this.hash = crypto
      .pbkdf2Sync(password, this.salt, 1000, 64, 'sha512')
      .toString('hex');
  }

  validPassword(password) {
    const hash = crypto
      .pbkdf2Sync(password, this.salt, 1000, 64, 'sha512')
      .toString('hex');
    return this.hash === hash;
  }

  generateJwt() {
    return jwt.sign(
      {
        id: this.id,
        username: this.username,
        role: this.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  }
}

User.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: [3, 50],
        is: /^[a-zA-Z0-9_]+$/i,
      },
    },
    role: {
      type: DataTypes.ENUM('admin', 'basic'),
      allowNull: false,
      defaultValue: 'basic',
    },
    hash: { type: DataTypes.STRING, allowNull: false },
    salt: { type: DataTypes.STRING, allowNull: false },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
  }
);

export default User;
