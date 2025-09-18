require('dotenv').config();
import { test, expect } from '@playwright/test';

test('test login flow', async ({ page }) => {
  await page.goto('https://app.apprabbit.com/login');

  const logInWithEmail = page.getByRole('button', { name: 'Continue With Email' });

  logInWithEmail.click();

  await page.getByRole('textbox', { name: 'Email' }).fill('heroemenalom73@gmail.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.MY_PASSWORD!);
  await page.getByRole('button', { name: 'Log In' }).click();

  await expect(page).toHaveURL('https://app.apprabbit.com/app/builder');


});