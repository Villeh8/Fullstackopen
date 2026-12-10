import { useState } from 'react'

const Blog = ({ blog, likeBlog, removeBlog, user }) => {
  const [visible, setVisible] = useState(false)

  const hideWhenVisible = {
    display: visible ? 'none' : ''
  }

  const showWhenVisible = {
    display: visible ? '' : 'none'
  }

  const blogStyle = {
    padding: 10,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const blogUser = blog.user

  const canRemove =
    blogUser &&
    user &&
    blogUser.username === user.username

  return (
    <div style={blogStyle} data-testid="blog">
      <div>
        {blog.title} {blog.author}

        <button
          onClick={() => setVisible(true)}
          style={hideWhenVisible}
        >
          view
        </button>
      </div>

      <div style={showWhenVisible}>
        <div>{blog.url}</div>

        <div>
          likes {blog.likes}
          <button onClick={likeBlog}>
            like
          </button>
        </div>

        <div>
          added by {blogUser ? blogUser.name : 'Unknown'}
        </div>

        {canRemove && (
          <button onClick={removeBlog}>
            delete
          </button>
        )}

        <button onClick={() => setVisible(false)}>
          hide
        </button>
      </div>
    </div>
  )
}

export default Blog
