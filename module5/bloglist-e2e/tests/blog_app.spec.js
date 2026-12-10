import { test, expect, beforeEach, describe } from '@playwright/test'
import { loginWith, createBlog } from './helper'

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')

    await request.post('/api/users', {
      data: {
        name: 'Ville',
        username: 'ville',
        password: 'salainen'
      }
    })

    await request.post('/api/users', {
      data: {
        name: 'Test User',
        username: 'testuser',
        password: 'salainen'
      }
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await page.goto('/login')

    await expect(
      page.getByRole('heading', { name: 'Log in to application' })
    ).toBeVisible()

    await expect(
      page.locator('input[type="text"]')
    ).toBeVisible()

    await expect(
      page.locator('input[type="password"]')
    ).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'ville', 'salainen')
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
      await expect(page).toHaveURL('/')
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'ville', 'wrongpassword')
      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'ville', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(
        page,
        'Learning Playwright',
        'Ville',
        'https://example.com'
      )

      await expect(
        page.getByText('Learning Playwright Ville')
      ).toBeVisible()

      await expect(page).toHaveURL('/')
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(
        page,
        'Learning Playwright',
        'Ville',
        'https://example.com'
      )

      await page.getByText('Learning Playwright Ville').click()

      await expect(page).toHaveURL(/\/blogs\/.+/)

      await page.getByRole('button', { name: 'like' }).click()

      await expect(
        page.getByText('likes 1')
      ).toBeVisible()
    })

    test('the creator can delete a blog', async ({ page }) => {
      await createBlog(
        page,
        'Blog to delete',
        'Ville',
        'https://example.com'
      )

      await page.getByText('Blog to delete Ville').click()

      page.on('dialog', dialog => dialog.accept())

      await page.getByRole('button', { name: 'delete' }).click()

      await expect(
        page.getByText('Blog to delete Ville')
      ).not.toBeVisible()

      await expect(page).toHaveURL('/')
    })

    test('only the creator can see the delete button', async ({ page }) => {
      await createBlog(
        page,
        'Ville blog',
        'Ville',
        'https://example.com'
      )

      await page.getByRole('button', { name: 'logout' }).click()

      await loginWith(page, 'testuser', 'salainen')

      await page.getByText('Ville blog Ville').click()

      await expect(
        page.getByRole('button', { name: 'like' })
      ).toBeVisible()

      await expect(
        page.getByRole('button', { name: 'delete' })
      ).toHaveCount(0)
    })
  })
})
