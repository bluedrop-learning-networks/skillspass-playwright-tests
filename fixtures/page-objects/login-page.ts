import { Page, expect } from '@playwright/test';
import { loginPage } from '../selectors';

export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    await this.page.locator(loginPage.emailInput).fill(email);
    await this.page.locator(loginPage.passwordInput).fill(password);
    await this.page.locator(loginPage.loginButton).click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectLoginPage() {
    await expect(this.page.locator(loginPage.emailInput)).toBeVisible();
    await expect(this.page.locator(loginPage.passwordInput)).toBeVisible();
  }
}
