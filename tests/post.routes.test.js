const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../models');

let testUser;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  const userResponse = await request(app)
    .post('/users')
    .send({ name: 'Test Author', email: 'author@test.com' });
  
  testUser = userResponse.body;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Post API Endpoints', () => {
  
  describe('POST /posts', () => {
    it('should create a new post for a specific user', async () => {
      const newPost = {
        title: 'Sequelize Testing',
        content: 'This is a test post content.',
        userid: testUser.id
      };

      const response = await request(app)
        .post('/posts')
        .send(newPost);

      expect(response.statusCode).toBe(201);
      expect(response.body.title).toBe(newPost.title);
      expect(response.body.userid).toBe(testUser.id);
    });
  });

  describe('GET /posts', () => {
    it('should return all posts', async () => {
      const response = await request(app).get('/posts');
      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /posts/:id', () => {
    it('should return a specific post by its ID', async () => {
      const tempPost = await request(app)
        .post('/posts')
        .send({ title: 'Find Me', content: '...', userid: testUser.id });

      const response = await request(app).get(`/posts/${tempPost.body.id}`);
      expect(response.statusCode).toBe(200);
      expect(response.body.title).toBe('Find Me');
    });

    it('should return 404 if post does not exist', async () => {
      const response = await request(app).get('/posts/9999');
      expect(response.statusCode).toBe(404);
    });
  });

  describe('GET /posts/user/:id', () => {
    it('should return all posts belonging to a specific user', async () => {
      const response = await request(app).get(`/posts/user/${testUser.id}`);
      expect(response.statusCode).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body[0].userid).toBe(testUser.id);
    });
  });

  describe('PUT /posts/:id', () => {
    it('should update the title or content of a post', async () => {
      const post = await request(app)
        .post('/posts')
        .send({ title: 'Original Title', content: '...', userid: testUser.id });

      const response = await request(app)
        .put(`/posts/${post.body.id}`)
        .send({ title: 'Updated Title' });

      expect(response.statusCode).toBe(200);
    });
  });

  describe('DELETE /posts/:id', () => {
    it('should delete a post successfully', async () => {
      const post = await request(app)
        .post('/posts')
        .send({ title: 'Delete Me', content: '...', userid: testUser.id });

      const response = await request(app).delete(`/posts/${post.body.id}`);
      expect(response.statusCode).toBe(200);

      const check = await request(app).get(`/posts/${post.body.id}`);
      expect(check.statusCode).toBe(404);
    });
  });
});