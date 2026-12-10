import { useState, useEffect } from 'react'
import loginService from './services/login'
import blogService from './services/blogs'
import Notification from './components/Notification'
import './index.css'
import { Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom'
import LoginForm from './components/LoginForm'
import BlogView from './components/BlogView'
import BlogList from './components/BlogList'
import BlogForm from './components/BlogForm'
import { Page, Navigation } from './components/StyledComponents'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON =
      window.localStorage.getItem('loggedBloglistUser')

    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)

      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({
        username,
        password
      })
      blogService.setToken(user.token)
      window.localStorage.setItem('loggedBloglistUser', JSON.stringify(user))
      setUser(user)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch (exception) {
      console.error('wrong username or password:', exception)
      showNotification('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBloglistUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject)

      setBlogs(blogs.concat(returnedBlog))

      showNotification(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
        'success'
      )

      navigate('/')

      return true
    } catch (exception) {
      console.error('blog creation failed:', exception)
      showNotification('blog creation failed', 'error')
      return false
    }
  }

  const likeBlog = async (blog) => {
    const updatedBlog = {
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url
    }

    try {
      const returnedBlog = await blogService.update(
        blog.id,
        updatedBlog
      )

      setBlogs(blogs.map(b =>
        b.id === blog.id
          ? { ...returnedBlog, user: blog.user }
          : b
      ))
    } catch (exception) {
      console.error('Like failed:', exception)
    }
  }

  const removeBlog = async (blog) => {
    const confirmed = window.confirm(
      `Remove blog ${blog.title} by ${blog.author}?`
    )

    if (!confirmed) {
      return
    }

    try {
      await blogService.remove(blog.id)

      setBlogs(
        blogs.filter(b => b.id !== blog.id)
      )

      showNotification(
        `blog ${blog.title} removed`,
        'success'
      )
      navigate('/')
    } catch (exception) {
      console.error('blog removal failed', exception)
      showNotification('blog removal failed', 'error')
    }
  }

  const showNotification = (message, type) => {
    setNotification({ message, type })

    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }
  
  return (
    <Page>
      <Navigation>
        <Link to="/">blogs</Link>
        {' '}
        {user
          ? (
            <>
              <Link to="/create">new blog</Link>
              {' '}
              <button onClick={handleLogout}>logout</button>
            </>
          )
          : <Link to="/login">login</Link>
        }
      </Navigation>

      <Notification
        message={notification?.message}
        type={notification?.type}
      />

      <Routes>
        <Route
          path="/"
          element={<BlogList blogs={blogs} />}
        />

        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blogs={blogs}
              likeBlog={likeBlog}
              removeBlog={removeBlog}
              user={user}
            />
          }
        />

        <Route
          path="/login"
          element={
            <LoginForm
              username={username}
              password={password}
              handleUsernameChange={({ target }) =>
                setUsername(target.value)
              }
              handlePasswordChange={({ target }) =>
                setPassword(target.value)
              }
              handleLogin={handleLogin}
            />
          }
        />

        <Route
          path="/create"
          element={
            user
              ? <BlogForm createBlog={addBlog} />
              : <Navigate replace to="/login" />
          }
        />
      </Routes>
    </Page>
  )
}

export default App