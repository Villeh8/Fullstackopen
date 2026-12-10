import { useParams } from 'react-router-dom'
import { BlogContainer, BlogTitle, BlogDetails, Button } from './StyledComponents'

const BlogView = ({ blogs, likeBlog, removeBlog, user }) => {
  const id = useParams().id

  const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return null
  }

  const blogUser = blog.user

  const canRemove =
    blogUser &&
    user &&
    blogUser.username === user.username

  return (
    <BlogContainer>
      <BlogTitle>
        {blog.title} {blog.author}
      </BlogTitle>

      <BlogDetails>
        <a href={blog.url}>{blog.url}</a>

        <p>
          likes {blog.likes}
          {user && (
            <Button onClick={() => likeBlog(blog)}>
              like
            </Button>
          )}
        </p>

        <p>
          added by {blogUser ? blogUser.name : 'Unknown'}
        </p>

        {canRemove && (
          <Button onClick={() => removeBlog(blog)}>
            delete
          </Button>
        )}
      </BlogDetails>
    </BlogContainer>
  )
}

export default BlogView