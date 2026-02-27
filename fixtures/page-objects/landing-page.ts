import { Page, expect } from '@playwright/test';
import { landingPage, months } from '../selectors';
import { RegistrationData } from '../test-data';

export class LandingPage {
  private currentLanguage: 'en' | 'es' = 'en';

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/client/dreambuilder/?cl=program');
    await this.page.waitForLoadState('networkidle');
  }

  async selectSiteLanguage(language: 'English' | 'Español') {
    await this.page.locator(landingPage.languageDropdown).selectOption(language);
    await this.page.waitForLoadState('networkidle');
    // Wait for the page to reload with new language
    await this.page.waitForTimeout(1000);
    this.currentLanguage = language === 'English' ? 'en' : 'es';
  }

  /**
   * Get the appropriate month value based on current language
   */
  private getMonthValue(monthIndex: number): string {
    const monthList = this.currentLanguage === 'en' ? months.english : months.spanish;
    return monthList[monthIndex];
  }

  /**
   * Convert an English month name to the current language equivalent
   */
  private translateMonth(englishMonth: string): string {
    const englishIndex = months.english.findIndex(
      (m) => m.toLowerCase() === englishMonth.toLowerCase() || m.substring(0, 3).toLowerCase() === englishMonth.substring(0, 3).toLowerCase()
    );
    if (englishIndex === -1) return englishMonth;
    return this.currentLanguage === 'en' ? months.english[englishIndex] : months.spanish[englishIndex];
  }

  async fillRegistrationForm(data: RegistrationData) {
    // Fill fields using placeholder patterns that work for both languages
    // First name: "First Name" (EN) or "Nombre" (ES)
    await this.page.locator('input[placeholder="First Name"], input[placeholder="Nombre"]').fill(data.firstName);

    // Last name: "Last Name" (EN) or "Apellido" (ES)
    await this.page.locator('input[placeholder="Last Name"], input[placeholder="Apellido"]').fill(data.lastName);

    // Email: "Email Address" (EN) or "Correo electrónico" (ES)
    await this.page.locator('input[placeholder="Email Address"], input[placeholder="Correo electrónico"]').fill(data.email);

    // Password: "Password" (EN) or "Crear una contraseña" (ES)
    await this.page.locator('input[placeholder="Password"], input[placeholder="Crear una contraseña"]').fill(data.password);

    // Confirm Password: "Confirm Password" (EN) or "Confirmar contraseña" (ES)
    await this.page.locator('input[placeholder="Confirm Password"], input[placeholder="Confirmar contraseña"]').fill(data.password);

    // Program language - these option values are the same in both languages
    await this.page.locator(landingPage.programLanguageDropdown).selectOption(data.programLanguage);

    // Birth date - translate month if needed
    const monthValue = this.translateMonth(data.birthMonth);
    await this.page.locator(landingPage.birthMonthDropdown).selectOption(monthValue);
    await this.page.locator(landingPage.birthDayDropdown).selectOption(data.birthDay);

    // Country (option values are the same in both languages)
    await this.page.locator(landingPage.countryDropdown).selectOption(data.country);

    // Wait for any dynamic fields to appear
    await this.page.waitForTimeout(500);

    // Country-specific fields for Chile/Peru
    if (data.country === 'Chile' || data.country === 'Peru') {
      await this.fillChilePeruFields(data);
    }

    // USA-specific fields
    if (data.country === 'United States') {
      await this.fillUSAFields(data);
    }

    // Accept terms
    await this.page.locator(landingPage.termsCheckbox).check();
  }

  private async fillChilePeruFields(data: RegistrationData) {
    // Get the text inputs that appeared after country selection
    // They are: Phone, ID, City
    const phoneInput = this.page.locator(landingPage.phoneNumberInput);
    const idInput = this.page.locator(landingPage.idNumberInput);
    const cityInput = this.page.locator(landingPage.cityInput);

    if (data.phoneNumber && (await phoneInput.count()) > 0) {
      await phoneInput.fill(data.phoneNumber);
    }
    if (data.idNumber && (await idInput.count()) > 0) {
      await idInput.fill(data.idNumber);
    }
    if (data.city && (await cityInput.count()) > 0) {
      await cityInput.fill(data.city);
    }
    if (data.region) {
      await this.page.locator(landingPage.regionDropdown).selectOption(data.region);
    }
  }

  private async fillUSAFields(data: RegistrationData) {
    // USA has State dropdown and Zip code field
    // For now we'll just fill minimal required fields
    const stateDropdown = this.page.locator('select >> nth=5');
    if ((await stateDropdown.count()) > 0) {
      // Select a default state if not specified
      await stateDropdown.selectOption({ index: 1 }); // First non-placeholder option
    }

    const zipInput = this.page.locator(landingPage.zipCodeInput);
    if ((await zipInput.count()) > 0) {
      await zipInput.fill('12345');
    }
  }

  async submitRegistration() {
    await this.page.locator(landingPage.submitButton).click();
  }

  async confirmRegistration() {
    // Wait for confirmation modal (English or Spanish)
    const modalEN = this.page.locator(landingPage.confirmationModal.containerEN);
    const modalES = this.page.locator(landingPage.confirmationModal.containerES);
    await expect(modalEN.or(modalES)).toBeVisible({ timeout: 10000 });

    // Click confirm button (English or Spanish)
    const confirmEN = this.page.locator(landingPage.confirmationModal.confirmButtonEN);
    const confirmES = this.page.locator(landingPage.confirmationModal.confirmButtonES);
    await confirmEN.or(confirmES).click();
  }

  async expectSuccessModal() {
    // Success modal can be in English or Spanish - wait longer for network request to complete
    const msgEN = this.page.locator(landingPage.successModal.messageEN);
    const msgES = this.page.locator(landingPage.successModal.messageES);
    await expect(msgEN.or(msgES)).toBeVisible({ timeout: 30000 });
  }

  async dismissSuccessModal() {
    await this.page.locator(landingPage.successModal.okButton).click();
  }

  async clickLearnerLogin() {
    await this.page.locator(landingPage.learnerLoginButton).click();
  }

  /**
   * Complete registration flow
   */
  async register(data: RegistrationData) {
    await this.fillRegistrationForm(data);
    await this.submitRegistration();
    await this.confirmRegistration();
    await this.expectSuccessModal();
    await this.dismissSuccessModal();
  }
}
