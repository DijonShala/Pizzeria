import Pizza from '../models/Pizza.js';

/**
 * GET all pizzas (public)
 */
export const getPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.findAll();
    res.json(pizzas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET pizza by ID (public)
 */
export const getPizzaById = async (req, res) => {
  try {
    const pizza = await Pizza.findByPk(req.params.id);
    if (!pizza) {
      return res.status(404).json({ message: 'Pizza not found' });
    }
    res.json(pizza);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST create pizza (admin only)
 */
export const createPizza = async (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  try {
    const pizza = await Pizza.create(req.body);
    res.status(201).json(pizza);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * PUT update pizza (admin only)
 */
export const updatePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByPk(req.params.id);
    if (!pizza) {
      return res.status(404).json({ message: 'Pizza not found' });
    }

    await pizza.update(req.body);
    res.json(pizza);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * DELETE pizza (admin only)
 */
export const deletePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByPk(req.params.id);
    if (!pizza) {
      return res.status(404).json({ message: 'Pizza not found' });
    }

    await pizza.destroy();
    res.json({ message: 'Pizza deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
