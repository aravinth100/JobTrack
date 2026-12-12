import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Auth middleware: verifies JWT from Authorization: Bearer <token>
 * and attaches req.user (the user document fields).
 */
export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Authorization token missing or malformed' });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select('email');
    if (!user) {
      res.status(401).json({ message: 'Invalid or expired token' });
      return;
    }

    req.user = { _id: user._id, email: user.email };
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

export default authenticate;
