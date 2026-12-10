import styled from 'styled-components'

export const Button = styled.button`
  background: orange;
  font-size: 1em;
  margin: 0.5em;
  padding: 0.5em 1em;
  border: 2px solid black;
  border-radius: 5px;
  cursor: pointer;
`

export const Input = styled.input`
  margin: 0.25em;
  padding: 0.5em;
  border: 1px solid gray;
  border-radius: 4px;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5em;
`

export const Page = styled.div`
  padding: 2em;
  background: lightgrey;
  min-height: 100vh;
`

export const Navigation = styled.div`
  background: lightblue;
  padding: 2em;
  margin-bottom: 2em;

  a {
    margin-right: 2em;
    color: black;
    text-decoration: none;
    font-weight: bold;
  }
`

export const NotificationBox = styled.div`
  padding: 1em;
  margin: 1em 0;
  border: 2px solid;
  border-radius: 5px;

  &.success {
    color: green;
    background: lightgreen;
  }

  &.error {
    color: darkred;
    background: pink;
  }
`

export const BlogContainer = styled.div`
  padding: 1em;
  margin: 1em 0;
  border: 1px solid brown;
  border-radius: 8px;
  background: white;
`

export const BlogTitle = styled.h3`
  margin-top: 0;
  color: brown;
`

export const BlogDetails = styled.div`
  margin-top: 0.5em;
`