import { Application } from '../models/Application.js';
import { httpError } from '../utils/httpError.js';

const FIELDS = ['company', 'role', 'status', 'appliedOn', 'nextDate', 'link', 'notes'];

// Whitelist fields so a client can never change the owner
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((key) => key in body).map((key) => [key, body[key]]));

// Every query includes the owner, so users only reach their own records
const owned = (req) => ({ _id: req.params.id, user: req.userId });

export async function list(req, res) {
  res.json(await Application.find({ user: req.userId }).sort('-createdAt'));
}

export async function create(req, res) {
  res.status(201).json(await Application.create({ ...pick(req.body), user: req.userId }));
}

export async function update(req, res) {
  const doc = await Application.findOneAndUpdate(owned(req), pick(req.body), { new: true, runValidators: true });
  if (!doc) throw httpError(404, 'Application not found');
  res.json(doc);
}

export async function remove(req, res) {
  const doc = await Application.findOneAndDelete(owned(req));
  if (!doc) throw httpError(404, 'Application not found');
  res.status(204).end();
}