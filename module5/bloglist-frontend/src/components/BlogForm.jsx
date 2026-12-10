import { useState } from 'react'
import { Button, Input, Form } from './StyledComponents'

const BlogForm = ({ createBlog }) => {
  const [newTitle, setNewTitle] = useState('')
  const [newAuthor, setNewAuthor] = useState('')
  const [newUrl, setNewUrl] = useState('')

  const addBlog = async (event) => {
    event.preventDefault()

    const blogObject = {
      title: newTitle,
      author: newAuthor,
      url: newUrl
    }

    const success = await createBlog(blogObject)

    if (success) {
      setNewTitle('')
      setNewAuthor('')
      setNewUrl('')
    }
  }

  return (
    <div>
      <h2>Create new blog</h2>

      <Form onSubmit={addBlog}>
        <div>
          title:
          <Input
            value={newTitle}
            onChange={({ target }) =>
              setNewTitle(target.value)
            }
          />
        </div>

        <div>
          author:
          <Input
            value={newAuthor}
            onChange={({ target }) =>
              setNewAuthor(target.value)
            }
          />
        </div>

        <div>
          url:
          <Input
            value={newUrl}
            onChange={({ target }) =>
              setNewUrl(target.value)
            }
          />
        </div>

        <Button type="submit">create</Button>
      </Form>
    </div>
  )
}

export default BlogForm
