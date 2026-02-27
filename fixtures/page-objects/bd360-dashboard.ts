import { Page, expect } from '@playwright/test';
import { bd360Dashboard, settingsPage } from '../selectors';

export class BD360Dashboard {
  constructor(private page: Page) {}

  async expectDashboard() {
    // Verify we're on the BD360 dashboard
    await this.page.waitForLoadState('networkidle');
    // The dashboard should have a user menu
    await expect(this.page.locator(bd360Dashboard.userMenuDropdown).first()).toBeVisible({ timeout: 10000 });
  }

  async openUserMenu() {
    await this.page.locator(bd360Dashboard.userMenuDropdown).first().click();
  }

  async goToSettings() {
    await this.openUserMenu();
    await this.page.locator(bd360Dashboard.settingsLink).click();
    await this.page.waitForLoadState('networkidle');
  }

  async goBackToTraining() {
    await this.page.locator(bd360Dashboard.backToTrainingLink).click();
    await this.page.waitForLoadState('networkidle');
  }

  async openToolsAndTemplates() {
    // This opens in a new tab
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.page.locator(bd360Dashboard.toolsLink).click(),
    ]);
    await newPage.waitForLoadState('networkidle');
    return newPage;
  }

  async logout() {
    await this.openUserMenu();
    await this.page.locator(bd360Dashboard.logoutLink).click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get the current language based on UI elements
   */
  async getCurrentLanguage(): Promise<'en' | 'es'> {
    // Check for Spanish-specific text
    const isSpanish = await this.page.locator('text=Ajustes, text=Herramientas').count() > 0;
    return isSpanish ? 'es' : 'en';
  }
}

export class SettingsPage {
  constructor(private page: Page) {}

  async expectSettingsPage() {
    await this.page.waitForLoadState('networkidle');
    // Look for settings-related content
    await expect(this.page.locator('text=Settings, text=Ajustes, text=Privacy, text=Privacidad').first()).toBeVisible();
  }

  async isPrivacyModeActive(): Promise<boolean> {
    const toggle = this.page.locator(settingsPage.privacyModeToggle);
    return toggle.isChecked();
  }

  async togglePrivacyMode(enable: boolean) {
    const toggle = this.page.locator(settingsPage.privacyModeToggle);
    const isChecked = await toggle.isChecked();
    if (isChecked !== enable) {
      await toggle.click();
      await this.page.locator(settingsPage.saveButton).click();
      await this.page.waitForLoadState('networkidle');
    }
  }
}
