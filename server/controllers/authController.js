import { User } from '../models/User.js';

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 */
export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required' });
      return;
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      res.status(409).json({ message: 'Email already registered' });
      return;
    }

    const user = await User.create({
      email: email.toLowerCase().trim(),
      passwordHash: password,
    });

    const token = User.signToken(user._id);

    res.status(201).json({
      message: 'Registered successfully',
      token,
      user: { _id: user._id, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Login a user
 * @route   POST /api/auth/login
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required' });
      return;
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }

    const token = User.signToken(user._id);

    res.status(200).json({
      message: 'Logged in successfully',
      token,
      user: { _id: user._id, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Get current user
 * @route   GET /api/auth/me
 */
export const me = async (req, res) => {
  res.status(200).json({
    user: {
      _id: req.user._id,
      email: req.user.email,
    },
  });
};

/**
 * @desc    Logout a user (client clears token)
 * @route   POST /api/auth/logout
 */
export const logout = async (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};