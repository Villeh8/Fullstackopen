import { expect } from '@playwright/test'

const loginWith = async (page, username, password) => {
  await page.goto('/login')

  await page.locator('input[type="text"]').fill(username)
  await page.locator('input[type="password"]').fill(password)

  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('link', { name: 'new blog' }).click()

  await expect(page).toHaveURL('/create')

  const inputs = page.getByRole('textbox')
  await inputs.nth(0).fill(title)
  await inputs.nth(1).fill(author)
  await inputs.nth(2).fill(url)

  await page.getByRole('button', { name: 'create' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByText(`${title} ${author}`)).toBeVisible()
}

export { loginWith, createBlog }