import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { app } from '../src/app.js';
import { User } from '../src/models/user.js';

let db;
before(async () => {
  process.env.JWT_SECRET = 'test-secret';
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
  await User.init();
});
after(async () => { await mongoose.disconnect(); await db.stop(); });

const signup = async (email) => (await request(app).post('/api/auth/register')
  .send({ name: 'Test', email, password: 'password123' })).body.token;

test('rejects requests without a token', async () => {
  await request(app).get('/api/applications').expect(401);
});

test('validates input and protects ownership', async () => {
  const a = await signup('a@test.com');
  const b = await signup('b@test.com');
  const as = (t) => ({ Authorization: `Bearer ${t}` });
  await request(app).post('/api/applications').set(as(a)).send({ role: 'SDE' }).expect(400);
  const { body } = await request(app).post('/api/applications').set(as(a))
    .send({ company: 'Acme', role: 'SDE' }).expect(201);
  const url = `/api/applications/${body._id}`;
  await request(app).patch(url).set(as(b)).send({ status: 'Offer' }).expect(404);
  await request(app).delete(url).set(as(b)).expect(404);
  const res = await request(app).patch(url).set(as(a)).send({ status: 'Interview' }).expect(200);
  assert.equal(res.body.status, 'Interview');
  await request(app).delete(url).set(as(a)).expect(204);
});

test('register and login handle bad input', async () => {
  const post = (path, body) => request(app).post(`/api/auth/${path}`).send(body);
  await post('register', { name: 'C', email: 'c@test.com', password: 'short' }).expect(400);
  await post('register', { name: 'C', email: 'bad', password: 'password123' }).expect(400);
  await signup('c@test.com');
  await post('login', { email: 'c@test.com', password: 'wrongpass1' }).expect(401);
  await post('login', { email: 'C@test.com', password: 'password123' }).expect(200);
});