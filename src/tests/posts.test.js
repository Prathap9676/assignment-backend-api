const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Post = require('../models/Post');
const mongoose = require('mongoose');

describe('Posts API', () => {
  let token;
  let user;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/assignment_test';
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await User.deleteMany({});
    await Post.deleteMany({});
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await User.deleteMany({});
    await Post.deleteMany({});

    user = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });

    token = loginRes.body.data.token;
  });

  describe('GET /api/posts', () => {
    it('should get all published posts', async () => {
      await Post.create([
        {
          title: 'Published Post 1',
          content: 'Content 1',
          author: user._id,
          isPublished: true
        },
        {
          title: 'Published Post 2',
          content: 'Content 2',
          author: user._id,
          isPublished: true
        }
      ]);

      const res = await request(app)
        .get('/api/posts');

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.posts).toHaveLength(2);
    });

    it('should not show unpublished posts to public', async () => {
      await Post.create([
        {
          title: 'Published Post',
          content: 'Content',
          author: user._id,
          isPublished: true
        },
        {
          title: 'Unpublished Post',
          content: 'Content',
          author: user._id,
          isPublished: false
        }
      ]);

      const res = await request(app)
        .get('/api/posts');

      expect(res.statusCode).toBe(200);
      expect(res.body.data.posts).toHaveLength(1);
      expect(res.body.data.posts[0].isPublished).toBe(true);
    });
  });

  describe('POST /api/posts', () => {
    it('should create a new post', async () => {
      const res = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'New Post',
          content: 'This is a new post',
          tags: ['test', 'example']
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.post).toHaveProperty('title', 'New Post');
    });

    it('should not create post without authentication', async () => {
      const res = await request(app)
        .post('/api/posts')
        .send({
          title: 'New Post',
          content: 'This is a new post'
        });

      expect(res.statusCode).toBe(401);
    });

    it('should not create post with invalid data', async () => {
      const res = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: '',
          content: ''
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/posts/:id', () => {
    it('should get a single post', async () => {
      const post = await Post.create({
        title: 'Test Post',
        content: 'Test Content',
        author: user._id,
        isPublished: true
      });

      const res = await request(app)
        .get(`/api/posts/${post._id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.post).toHaveProperty('title', 'Test Post');
    });

    it('should increment views when post is viewed', async () => {
      const post = await Post.create({
        title: 'Test Post',
        content: 'Test Content',
        author: user._id,
        isPublished: true
      });

      await request(app).get(`/api/posts/${post._id}`);
      await request(app).get(`/api/posts/${post._id}`);

      const updatedPost = await Post.findById(post._id);
      expect(updatedPost.views).toBe(2);
    });
  });

  describe('PUT /api/posts/:id', () => {
    it('should update a post', async () => {
      const post = await Post.create({
        title: 'Original Title',
        content: 'Original Content',
        author: user._id
      });

      const res = await request(app)
        .put(`/api/posts/${post._id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Updated Title',
          content: 'Updated Content'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.post).toHaveProperty('title', 'Updated Title');
    });

    it('should not update post without authentication', async () => {
      const post = await Post.create({
        title: 'Test Post',
        content: 'Test Content',
        author: user._id
      });

      const res = await request(app)
        .put(`/api/posts/${post._id}`)
        .send({
          title: 'Updated Title'
        });

      expect(res.statusCode).toBe(401);
    });
  });

  describe('DELETE /api/posts/:id', () => {
    it('should delete a post', async () => {
      const post = await Post.create({
        title: 'Test Post',
        content: 'Test Content',
        author: user._id
      });

      const res = await request(app)
        .delete(`/api/posts/${post._id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      const deletedPost = await Post.findById(post._id);
      expect(deletedPost).toBeNull();
    });
  });
});

