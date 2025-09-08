import { Page, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput = 'input[name="username"]';
  readonly passwordInput = 'input[name="password"]';
  readonly loginButton = 'button[type="submit"]';

constructor(page: Page) {
  this.page = page;
}


async login(username: string, password: string) {
  await this.page.fill(this.usernameInput, username);
  await this.page.fill(this.passwordInput, password);
  await this.page.click(this.loginButton);
  }

async assertOnDashboard() {
  await expect(this.page).toHaveURL(/dashboard/);
  }
}