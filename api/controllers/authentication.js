import passport from 'passport';
import User from '../models/User.js';

/**
 * LOGIN
 */
const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: 'Username and password are required',
    });
  }

  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    if (!user) {
      return res
        .status(401)
        .json({ message: info?.message || 'Invalid login' });
    }

    return res.json({
      token: user.generateJwt(),
    });
  })(req, res);
};

/**
 * REGISTER (username + password only)
 */
const register = async (req, res) => {
  const { username, password, role } = req.body; // accept role

  if (!username || !password) {
    return res.status(400).json({
      message: 'Username and password are required',
    });
  }

  const validRoles = ['admin', 'basic'];
  const userRole = validRoles.includes(role) ? role : 'basic';

  try {
    const existingUser = await User.findOne({ where: { username } });

    if (existingUser) {
      return res.status(409).json({
        message: 'Username already exists',
      });
    }

    const user = User.build({ username, role: userRole }); // set role here
    user.setPassword(password);
    await user.save();

    return res.status(201).json({
      token: user.generateJwt(),
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export default {
  login,
  register,
};
