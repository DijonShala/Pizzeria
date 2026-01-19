import dotenv from 'dotenv';
dotenv.config();

import { Router } from 'express';
import { expressjwt as jwt } from 'express-jwt';

import ctrlAuthentication from '../controllers/authentication.js';
import * as pizzaCtrl from '../controllers/pizzeria.js';
import { isAdmin } from '../middleware/auth.js';

const router = Router();
console.log('JWT_SECRET in api.js:', process.env.JWT_SECRET);

/**
 * JWT middleware
 */
const auth = jwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  requestProperty: 'payload',
});

/* ===========================
   AUTHENTICATION
   =========================== */
router.post('/login', ctrlAuthentication.login);
router.post('/register', ctrlAuthentication.register);

/* ===========================
   PIZZERIA (REST API)
   =========================== */

/**
 * Public routes
 */
router.get('/pizzas', pizzaCtrl.getPizzas);
router.get('/pizzas/:id', pizzaCtrl.getPizzaById);

/**
 * Admin protected routes
 */
router.post('/pizzas', auth, pizzaCtrl.createPizza);
router.put('/pizzas/:id', auth, pizzaCtrl.updatePizza);
router.delete('/pizzas/:id', auth, pizzaCtrl.deletePizza);

export default router;
