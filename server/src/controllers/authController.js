import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.js';
import { httpError } from '../utils/httpError.js';

const session = (user) => ({
  name: user.name,
  token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
});

export async function register(req, res) {
  const { name, email, password } = req.body ?? {};
  if (typeof password !== 'string' || password.length < 8)
    throw httpError(400, 'Password needs at least 8 characters');
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  const user = await User.findOne({ email: String(email).trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    throw httpError(401, 'Email or password is incorrect');
  res.json(session(user));
}