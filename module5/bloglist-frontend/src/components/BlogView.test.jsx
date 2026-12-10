import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import BlogView from './BlogView'

const blog = {
  id: '123',
  title: 'Learning React',
  author: 'Ville',
  url: 'https://example.com',
  likes: 5,
  user: {
    username: 'ville',
    name: 'Ville'
  }
}

const renderBlogView = (user, likeBlog = vi.fn(), removeBlog = vi.fn()) => {
  return render(
    <MemoryRouter initialEntries={['/blogs/123']}>
      <Routes>
        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blogs={[blog]}
              likeBlog={likeBlog}
              removeBlog={removeBlog}
              user={user}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  )
}

test('blog details are shown to a user who is not logged in', () => {
  renderBlogView(null)

  expect(screen.getByText('Learning React Ville')).toBeVisible()
  expect(screen.getByText('https://example.com')).toBeVisible()
  expect(screen.getByText('likes 5')).toBeVisible()
  expect(screen.getByText('added by Ville')).toBeVisible()

  expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('logged-in user who did not create the blog sees only the like button', () => {
  renderBlogView({
    username: 'other',
    name: 'Other User'
  })

  expect(screen.getByText('Learning React Ville')).toBeVisible()
  expect(screen.getByText('https://example.com')).toBeVisible()
  expect(screen.getByText('likes 5')).toBeVisible()

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
})

test('blog creator sees both like and delete buttons', () => {
  renderBlogView({
    username: 'ville',
    name: 'Ville'
  })

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'delete' })).toBeVisible()
})
