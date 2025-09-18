require('dotenv').config();
import { test, expect } from '@playwright/test';

test('api test', async ({ page }) => {
  const res = await page.goto('https://app.apprabbit.com/login');
  
  if(!res) throw new Error('No response from the server? i guess');

  // exepect page status to be 200
  await expect(res.ok()).toBe(true);
})

test('ui test', async ({ page }) => {
  await page.goto('https://app.apprabbit.com/login');

  const logInWithEmail = page.getByRole('button', { name: 'Continue With Email' });

  logInWithEmail.click();

  await page.getByRole('textbox', { name: 'Email' }).fill('heroemenalom73@gmail.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.MY_PASSWORD!);
  const res = await page.getByRole('button', { name: 'Log In' }).click();


  await expect(page).toHaveURL('https://app.apprabbit.com/app/builder');


});