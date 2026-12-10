import { Button, Input, Form } from './StyledComponents'

const LoginForm = ({
  username,
  password,
  handleUsernameChange,
  handlePasswordChange,
  handleLogin
}) => {
  return (
    <div>
      <h2>Log in to application</h2>

      <Form onSubmit={handleLogin}>
        <div>
          username
          <Input
            type="text"
            value={username}
            onChange={handleUsernameChange}
          />
        </div>

        <div>
          password
          <Input
            type="password"
            value={password}
            onChange={handlePasswordChange}
          />
        </div>

        <Button type="submit">login</Button>
      </Form>
    </div>
  )
}

export default LoginForm