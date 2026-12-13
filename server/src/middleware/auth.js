import jwt from 'jsonwebtoken';
import { httpError } from '../utils/httpError.js';

export function requireAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
  } catch {
    throw httpError(401, 'Please log in again');
  }
  next();
}