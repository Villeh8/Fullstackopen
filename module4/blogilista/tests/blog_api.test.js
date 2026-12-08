const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')

const api = supertest(app)

const initialBlogs = [
  {
    title: 'Testi Blogi1',
    author: 'Ville',
    url: 'https://example.com/1',
    likes: 1
  },
  {
    title: 'Testi jatkuu',
    author: 'Ville Kaksi (2)',
    url: 'https://example.com/2',
    likes: 10000000000
  }
]

beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(initialBlogs)
})

after(async () => {
  await mongoose.connection.close()
})

describe('when there are some blogs saved', () => {

  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length)
  })

  test('blogs are identified by id', async () => {
    const response = await api.get('/api/blogs')

    assert(response.body[0].id)
    assert.strictEqual(response.body[0]._id, undefined)
  })

  test('a valid blog can be added', async () => {
    const newBlog = {
      title: 'Testi POST',
      author: 'Ville',
      url: 'https://example.com/new',
      likes: 15
    }

    await api
      .post('/api/blogs')
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, initialBlogs.length + 1)

    const titles = response.body.map(blog => blog.title)

    assert(titles.includes('Testi POST'))
  })

  test('a blog can be deleted', async () => {
    const response = await api.get('/api/blogs')
    const blogToDelete = response.body[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .expect(204)

    const blogsAtEnd = await api.get('/api/blogs')

    const ids = blogsAtEnd.body.map(blog => blog.id)

    assert(!ids.includes(blogToDelete.id))

    assert.strictEqual(
      blogsAtEnd.body.length,
      initialBlogs.length - 1
    )
  })
})
