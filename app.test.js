const request = require('supertest');
const app = require('./app');

describe('POST /login', () => {
  test('correct credentials -> 200', async () => {
    const res = await request(app)
      .post('/login')
      .send({ username: 'admin', password: '1234' });
    expect(res.statusCode).toBe(200);
  });

  test('wrong password -> 401', async () => {
    const res = await request(app)
      .post('/login')
      .send({ username: 'admin', password: 'wrong' });
    expect(res.statusCode).toBe(401);
  });

  test('missing fields -> 400', async () => {
    const res = await request(app).post('/login').send({});
    expect(res.statusCode).toBe(400);
  });
});