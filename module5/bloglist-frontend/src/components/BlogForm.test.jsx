import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('calls createBlog with correct details when a new blog is created', async () => {
  const createBlog = vi.fn()

  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} />)

  const inputs = screen.getAllByRole('textbox')

  await user.type(inputs[0], 'Learning React')
  await user.type(inputs[1], 'Ville')
  await user.type(inputs[2], 'https://example.com')

  const createButton = screen.getByText('create')

  await user.click(createButton)

  expect(createBlog.mock.calls).toHaveLength(1)

  expect(createBlog.mock.calls[0][0]).toEqual({
    title: 'Learning React',
    author: 'Ville',
    url: 'https://example.com'
  })
})
