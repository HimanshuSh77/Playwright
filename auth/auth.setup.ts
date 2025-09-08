import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import cred from '../data/credentials.json';
import fs from 'fs';
import path from 'path';

const authFile = path.join(__dirname,'../playwright/.auth/login.json');

setup('Authenticate and save state', async ({ page }) => {
  // If state file already exists, skip re-login
  if (fs.existsSync(authFile)) {
    console.log('Auth state already exists, skipping login...');
    return;
  }

  console.log('Auth state not found, performing login...');
  await page.goto('/web/index.php/auth/login',{ waitUntil: 'domcontentloaded', timeout: 60000 });
  const loginPage = new LoginPage(page);
  await loginPage.login(cred.username, cred.password);
  await loginPage.assertOnDashboard();

  // Save authenticated state
  await page.context().storageState({ path: authFile });
  console.log(`Auth state saved to ${authFile}`);
});