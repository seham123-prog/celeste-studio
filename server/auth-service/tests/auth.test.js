const request = require('supertest');
const mongoose = require('mongoose');
const chai = require('chai');

const expect = chai.expect;

require('dotenv').config({ path: '.env.test' });

const app = require('../index');
const User = require('../models/User');

describe('Auth API Tests', function () {

  before(async function () {
    await mongoose.connection.close();
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany({});
  });

  afterEach(async function () {
    await User.deleteMany({});
  });

  after(async function () {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  it('should register a new user successfully', async function () {

    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: '123456'
      });

    expect(res.status).to.equal(201);
    expect(res.body.success).to.equal(true);
    expect(res.body.user.email).to.equal('test@example.com');
  });

  it('should reject duplicate emails', async function () {

    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'User One',
        email: 'duplicate@example.com',
        password: '123456'
      });

    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'User Two',
        email: 'duplicate@example.com',
        password: '123456'
      });

    expect(res.status).to.equal(400);
  });

  it('should login successfully', async function () {

    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Login User',
        email: 'login@example.com',
        password: '123456'
      });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'login@example.com',
        password: '123456'
      });

    expect(res.status).to.equal(200);
    expect(res.body.success).to.equal(true);
    expect(res.body).to.have.property('token');
  });

  it('should reject wrong password', async function () {

    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Wrong Password',
        email: 'wrong@example.com',
        password: '123456'
      });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'wrong@example.com',
        password: 'wrongpassword'
      });

    expect(res.status).to.equal(400);
  });

});