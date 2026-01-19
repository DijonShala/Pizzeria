import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import passport from 'passport';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

import apiRouter from './api/routes/api.js';

/**
 * Database & passport config
 */
import './api/models/db.js';
import './api/config/passport.js';
import { syncModels } from './api/models/sync.js';

(async () => {
  await syncModels(); // sync tables before server starts
})();

const port = process.env.PORT || 3000;
const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Middlewares
 */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(passport.initialize());

/**
 * API routes
 */
app.use('/api', apiRouter);

/**
 * Static Angular build
 */
app.use(express.static(join(__dirname, 'angular', 'build', 'browser')));

/**
 * Angular routing
 */

app.get(/.*/, (req, res) => {
  res.sendFile(join(__dirname, 'angular', 'build', 'browser', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
