import { test, expect } from '@playwright/test';
import { LandingPage, LoginPage, BD360Dashboard, SettingsPage } from '../fixtures/page-objects';
import {
  generateTestEmail,
  defaultChileEnglishRegistration,
  defaultPeruSpanishRegistration,
  RegistrationData,
} from '../fixtures/test-data';

/**
 * DreamBuilder Registration E2E Test Suite
 *
 * Test flow:
 * 1. Go to DreamBuilder landing page
 * 1.1 Fill out the registration form & submit
 * 1.2 Check email confirmation (requires manual email verification or API)
 * 1.3 Confirm account via email link
 * 1.4 Click Login button
 * 1.5 Enter credentials and login
 * 1.6 Navigate to Settings
 * 1.7 Go back to training
 * 1.8 Open Tools & Templates
 * 1.9 Close Tools and logout
 */

test.describe('DreamBuilder Registration Flow', () => {
  test.describe('English + Chile Configuration', () => {
    let testEmail: string;
    const password = defaultChileEnglishRegistration.password;

    test.beforeEach(() => {
      testEmail = generateTestEmail('chile_en');
    });

    test('1.0 - Landing page loads correctly', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Verify key elements are visible
      await expect(page.locator('text=Register Now')).toBeVisible();
      await expect(page.locator('input[placeholder="First Name"]')).toBeVisible();
      await expect(page.locator('button:has-text("Submit")')).toBeVisible();
    });

    test('1.1 - Fill registration form and submit (Chile/English)', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      const registrationData: RegistrationData = {
        ...defaultChileEnglishRegistration,
        email: testEmail,
      };

      // Fill form
      await landingPage.fillRegistrationForm(registrationData);

      // Submit form
      await landingPage.submitRegistration();

      // Verify confirmation modal appears
      await expect(page.locator('text=Confirm Your Registration Information')).toBeVisible();

      // Verify displayed data in the modal (using more specific selectors)
      await expect(page.locator(`text=First Name: ${registrationData.firstName}`)).toBeVisible();
      await expect(page.locator(`text=Last Name: ${registrationData.lastName}`)).toBeVisible();
      await expect(page.locator(`text=Email Address: ${registrationData.email}`)).toBeVisible();

      // Confirm registration
      await landingPage.confirmRegistration();

      // Verify success modal
      await landingPage.expectSuccessModal();
      await expect(page.locator('text=An email has been sent to the address provided')).toBeVisible();

      // Dismiss modal
      await landingPage.dismissSuccessModal();
    });

    test('1.1a - Form validation - missing required fields', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Try to submit without filling anything
      await page.locator('button:has-text("Submit")').click();

      // Form should not submit (validation should prevent)
      await expect(page.locator('text=Confirm Your Registration Information')).not.toBeVisible();
    });

    test('1.1b - Password visibility toggle', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Fill password
      await page.locator('input[placeholder="Password"]').fill('TestPass123!');

      // Password should be masked by default
      await expect(page.locator('input[placeholder="Password"]')).toHaveAttribute('type', 'password');

      // Click show password
      await page.locator('#showPassReg').check();

      // Password should now be visible (type=text)
      await expect(page.locator('input[placeholder="Password"]')).toHaveAttribute('type', 'text');
    });

    test('1.1c - Country selection shows additional fields for Chile', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Initially Chile-specific fields should not be visible
      await expect(page.locator('input[placeholder="Telephone Number"]')).not.toBeVisible();

      // Select Chile
      await page.locator('select >> nth=4').selectOption('Chile');

      // Chile-specific fields should now be visible
      await expect(page.locator('input[placeholder="Telephone Number"]')).toBeVisible();
      await expect(page.locator('input[placeholder="ID Number"]')).toBeVisible();
      await expect(page.locator('input[placeholder="City"]')).toBeVisible();
    });
  });

  test.describe('Spanish + Peru Configuration', () => {
    let testEmail: string;
    const password = defaultPeruSpanishRegistration.password;

    test.beforeEach(() => {
      testEmail = generateTestEmail('peru_es');
    });

    test('1.1 - Fill registration form and submit (Peru/Spanish)', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Switch to Spanish
      await landingPage.selectSiteLanguage('Español');

      const registrationData: RegistrationData = {
        ...defaultPeruSpanishRegistration,
        email: testEmail,
      };

      // Fill form
      await landingPage.fillRegistrationForm(registrationData);

      // Submit form
      await landingPage.submitRegistration();

      // Verify confirmation modal appears (Spanish: "Confirme su información de registro")
      await expect(
        page.locator('text=Confirm Your Registration Information').or(page.locator('text=Confirme su información de registro'))
      ).toBeVisible({ timeout: 10000 });

      // Confirm registration
      await landingPage.confirmRegistration();

      // Verify success modal
      await landingPage.expectSuccessModal();

      // Dismiss modal
      await landingPage.dismissSuccessModal();
    });

    test('1.1c - Country selection shows additional fields for Peru', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Initially Peru-specific fields should not be visible
      await expect(page.locator('input[placeholder="Telephone Number"]')).not.toBeVisible();

      // Select Peru
      await page.locator('select >> nth=4').selectOption('Peru');

      // Peru-specific fields should now be visible
      await expect(page.locator('input[placeholder="Telephone Number"]')).toBeVisible();
      await expect(page.locator('input[placeholder="ID Number"]')).toBeVisible();
      await expect(page.locator('input[placeholder="City"]')).toBeVisible();
    });
  });

  test.describe('USA Configuration', () => {
    test('1.1 - Fill registration form and submit (USA/English)', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      const testEmail = generateTestEmail('usa_en');

      // Fill basic form
      await page.locator('input[placeholder="First Name"]').fill('Test');
      await page.locator('input[placeholder="Last Name"]').fill('User');
      await page.locator('input[placeholder="Email Address"]').fill(testEmail);
      await page.locator('input[placeholder="Password"]').fill('TestPassword123!');
      await page.locator('input[placeholder="Confirm Password"]').fill('TestPassword123!');
      await page.locator('select >> nth=1').selectOption('English');
      await page.locator('select >> nth=2').selectOption('Jan');
      await page.locator('select >> nth=3').selectOption('10');
      await page.locator('select >> nth=4').selectOption('United States');

      // Wait for USA-specific fields to appear
      await page.waitForTimeout(500);

      // USA has state dropdown and zip code - fill them
      const stateDropdown = page.locator('select >> nth=5');
      if ((await stateDropdown.count()) > 0) {
        // First two options are placeholder and separator, so use a state name
        await stateDropdown.selectOption('California');
      }

      const zipInput = page.locator('input[placeholder*="zip code"]');
      if ((await zipInput.count()) > 0) {
        await zipInput.fill('90210');
      }

      // Accept terms
      await page.locator('#toc').check();

      // Submit
      await page.locator('button:has-text("Submit")').click();

      // Verify confirmation modal
      await expect(page.locator('text=Confirm Your Registration Information')).toBeVisible({ timeout: 10000 });
    });

    test('1.1c - Country selection shows additional fields for USA', async ({ page }) => {
      const landingPage = new LandingPage(page);
      await landingPage.goto();

      // Select USA
      await page.locator('select >> nth=4').selectOption('United States');
      await page.waitForTimeout(500);

      // USA has state dropdown and zip code
      await expect(page.locator('select >> nth=5')).toBeVisible(); // State dropdown
      await expect(page.locator('input[placeholder*="zip"], input[placeholder*="código postal"]')).toBeVisible();
    });
  });
});

/**
 * Post-Registration Flow Tests
 *
 * These tests require a confirmed user account.
 * In a real CI environment, you would either:
 * 1. Use a pre-existing test account
 * 2. Integrate with email API (NotificationAPI) to retrieve confirmation links
 * 3. Use a test database seeder
 */
test.describe('Post-Registration Flow (requires confirmed account)', () => {
  // TODO: These tests need a confirmed account
  // For now, they are marked as skip
  // In production, integrate with NotificationAPI to complete email verification

  test.skip('1.5 - Login with credentials after email confirmation', async ({ page }) => {
    const landingPage = new LandingPage(page);
    const loginPage = new LoginPage(page);

    await landingPage.goto();
    await landingPage.clickLearnerLogin();

    // Login
    await loginPage.login('confirmed_test_user@example.com', 'TestPassword123!');

    // Should redirect to BD360
    await expect(page).toHaveURL(/bd360|dashboard/);
  });

  test.skip('1.6 - Navigate to Settings', async ({ page }) => {
    const bd360 = new BD360Dashboard(page);

    // Assuming already logged in
    await bd360.goToSettings();

    const settings = new SettingsPage(page);
    await settings.expectSettingsPage();

    // Verify privacy mode is inactive by default
    const isPrivacyActive = await settings.isPrivacyModeActive();
    expect(isPrivacyActive).toBe(false);
  });

  test.skip('1.7 - Go back to training', async ({ page }) => {
    const bd360 = new BD360Dashboard(page);

    await bd360.goBackToTraining();
    await bd360.expectDashboard();
  });

  test.skip('1.8 - Open Tools & Templates in new tab', async ({ page, context }) => {
    const bd360 = new BD360Dashboard(page);

    // This opens a new tab
    const toolsPage = await bd360.openToolsAndTemplates();

    // Verify it opened
    expect(toolsPage).toBeTruthy();
    await expect(toolsPage).toHaveURL(/tools|herramientas/);

    // Close the tools tab
    await toolsPage.close();
  });

  test.skip('1.9 - Logout', async ({ page }) => {
    const bd360 = new BD360Dashboard(page);

    await bd360.logout();

    // Should be back on landing page or login page
    await expect(page).toHaveURL(/client\/dreambuilder|login/);
  });
});
