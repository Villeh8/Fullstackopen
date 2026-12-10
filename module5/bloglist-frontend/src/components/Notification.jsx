import { NotificationBox } from './StyledComponents'

const Notification = ({ message, type }) => {
  if (!message) {
    return null
  }

  return (
    <NotificationBox className={type}>
      {message}
    </NotificationBox>
  )
}

export default Notification