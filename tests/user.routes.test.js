const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../models');

afterAll(async () => {
  await sequelize.close();
});
describe('User API Endpoints', () => {
  
  describe('GET /users', () => {
    it('should return all users', async () => {
      const response = await request(app).get('/users');
      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('POST /users', () => {
    it('should create a new user', async () => {
      const newUser = {
        name: 'John Doe',
        email: 'john@example.com'
      };
      const response = await request(app)
        .post('/users')
        .send(newUser);

      expect(response.statusCode).toBe(201);
      expect(response.body.name).toBe(newUser.name);
      expect(response.body).toHaveProperty('id');
    });
  });

  describe('GET /users/:id', () => {
    it('should return a specific user by ID', async () => {
      const user = await request(app).post('/users').send({ name: 'Jane', email: 'jane@example.com' });
      const userId = user.body.id;

      const response = await request(app).get(`/users/${userId}`);
      expect(response.statusCode).toBe(200);
      expect(response.body.id).toBe(userId);
      expect(response.body.name).toBe('Jane');
    });
  });

  describe('PUT /users/:id', () => {
    it('should update an existing user', async () => {
      const user = await request(app).post('/users').send({ name: 'Old Name', email: 'old@example.com' });
      const userId = user.body.id;

      const response = await request(app)
        .put(`/users/${userId}`)
        .send({ name: 'New Name' });

      expect(response.statusCode).toBe(200);
    });
  });

  describe('DELETE /users/:id', () => {
    it('should delete a user', async () => {
      const user = await request(app).post('/users').send({ name: 'To Delete', email: 'delete@example.com' });
      const userId = user.body.id;

      const response = await request(app).delete(`/users/${userId}`);
      expect(response.statusCode).toBe(200);

      const check = await request(app).get(`/users/${userId}`);
      expect(check.body).toBeFalsy(); 
    });
  });
});