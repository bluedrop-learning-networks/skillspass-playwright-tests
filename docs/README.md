# SkillsPass/DreamBuilder Playwright E2E Test Suite

## Overview

This test suite provides end-to-end testing for the DreamBuilder registration flow on SkillsPass. It supports multiple language/country configurations and validates the complete user registration journey.

**Base URL:** `https://<tenant_name>.shared-pre-prod.30a.dev/`

The application is multi-tenant where the tenant is identified by the subdomain before the first `.` in the hostname.

## Test Suite Structure

```
skillspass-playwright-tests/
├── playwright.config.ts        # Playwright configuration
├── package.json                # NPM scripts and dependencies
├── tests/
│   └── dreambuilder-registration.spec.ts  # Main test file
└── fixtures/
    ├── selectors.ts            # All CSS/locator selectors
    ├── test-data.ts            # Test data configurations
    ├── email-helper.ts         # NotificationAPI email verification helper
    └── page-objects/
        ├── index.ts
        ├── landing-page.ts     # Landing page actions
        ├── login-page.ts       # Login page actions
        └── bd360-dashboard.ts  # BD360 dashboard actions
```

## Tests Implemented

### Registration Flow Tests (9 passing)

| Test ID | Description | Status |
|---------|-------------|--------|
| 1.0 | Landing page loads correctly | ✅ |
| 1.1 (Chile/EN) | Full registration flow - Chile, English | ✅ |
| 1.1 (Peru/ES) | Full registration flow - Peru, Spanish | ✅ |
| 1.1 (USA/EN) | Full registration flow - USA, English | ✅ |
| 1.1a | Form validation - missing required fields | ✅ |
| 1.1b | Password visibility toggle | ✅ |
| 1.1c (Chile) | Country selection shows Chile-specific fields | ✅ |
| 1.1c (Peru) | Country selection shows Peru-specific fields | ✅ |
| 1.1c (USA) | Country selection shows USA-specific fields | ✅ |

### Post-Registration Flow Tests (skipped - require confirmed account)

| Test ID | Description | Status |
|---------|-------------|--------|
| 1.2 | Check email in NotificationAPI | ⏭️ Skip |
| 1.3 | Confirm account via email link | ⏭️ Skip |
| 1.4 | Click Login button | ⏭️ Skip |
| 1.5 | Login with credentials | ⏭️ Skip |
| 1.6 | Navigate to Settings | ⏭️ Skip |
| 1.7 | Go back to training | ⏭️ Skip |
| 1.8 | Open Tools & Templates | ⏭️ Skip |
| 1.9 | Logout | ⏭️ Skip |

## Key Discoveries

### Country-Specific Fields

When a user selects a country, additional fields appear dynamically:

**Chile:**
- Telephone Number
- ID Number
- City
- Region dropdown (Metropolitana de Santiago, Valparaíso, etc.)

**Peru:**
- Telephone Number
- ID Number
- City
- Region dropdown (Departamento de Lima, Departamento de Cusco, etc.)

**USA:**
- State dropdown (California, New York, etc.)
- Zip Code

### Spanish Translations

The UI changes based on language selection:

| Element | English | Spanish |
|---------|---------|---------|
| Submit button | Submit | Enviar |
| Confirmation modal title | Confirm Your Registration Information | Confirme su información de registro |
| Confirm button | Confirm & Register | Confirmar y registrarse |
| Success message | An email has been sent to the address provided | Un correo electrónico ha sido enviado a la dirección facilitada |

### Form Field Placeholders

**English:**
- First Name, Last Name, Email Address, Password, Confirm Password

**Spanish:**
- Nombre, Apellido, Correo electrónico, Crear una contraseña, Confirmar contraseña

## Running Tests

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run with browser visible
npm run test:headed

# Run with Playwright UI
npm run test:ui

# Run in debug mode
npm run test:debug

# Run only registration tests
npm run test:registration

# View HTML report after test run
npm run report
```

### Running Specific Test Configurations

```bash
# Run Chile/English tests
npx playwright test -g "Chile/English"

# Run Peru/Spanish tests
npx playwright test -g "Peru/Spanish"

# Run USA tests
npx playwright test -g "USA"

# Run all tests except those requiring confirmed account
npx playwright test --grep-invert "requires confirmed"
```

## Configuration

### playwright.config.ts

- **Base URL:** `https://dreambuilder.shared-pre-prod.30a.dev`
- **Browser:** Chromium
- **Workers:** 1 (sequential execution)
- **Screenshots:** Only on failure
- **Video:** Retain on failure
- **Trace:** On first retry

### Test Data

Test data is configured in `fixtures/test-data.ts`:

```typescript
// Chile/English configuration
{
  firstName: 'Test',
  lastName: 'User',
  password: 'TestPassword123!',
  programLanguage: 'English',
  birthMonth: 'Mar',
  birthDay: '15',
  country: 'Chile',
  phoneNumber: '555-123-4567',
  idNumber: '12345678',
  city: 'Santiago',
  region: 'Metropolitana de Santiago',
}

// Peru/Spanish configuration
{
  firstName: 'Test',
  lastName: 'Usuario',
  password: 'TestPassword123!',
  programLanguage: 'Español',
  birthMonth: 'Apr',
  birthDay: '20',
  country: 'Peru',
  phoneNumber: '555-987-6543',
  idNumber: '87654321',
  city: 'Lima',
  region: 'Departamento de Lima',
}
```

## Email Verification Integration

The test suite includes a helper for integrating with NotificationAPI for email verification:

**NotificationAPI Console:** https://app.ca.notificationapi.com/

**Environment ID:** `eypfsaedvl10j9btmi5apti88d`

To enable post-registration tests, set the `NOTIFICATION_API_KEY` environment variable and implement the email retrieval logic in `fixtures/email-helper.ts`.

## Page Objects

### LandingPage

```typescript
const landingPage = new LandingPage(page);
await landingPage.goto();
await landingPage.selectSiteLanguage('Español');
await landingPage.fillRegistrationForm(registrationData);
await landingPage.submitRegistration();
await landingPage.confirmRegistration();
await landingPage.expectSuccessModal();
await landingPage.dismissSuccessModal();
```

### LoginPage

```typescript
const loginPage = new LoginPage(page);
await loginPage.login(email, password);
await loginPage.expectLoginPage();
```

### BD360Dashboard

```typescript
const bd360 = new BD360Dashboard(page);
await bd360.expectDashboard();
await bd360.goToSettings();
await bd360.goBackToTraining();
await bd360.openToolsAndTemplates(); // Returns new page
await bd360.logout();
```

## Selectors Reference

All selectors are centralized in `fixtures/selectors.ts` for easy maintenance. Key selectors include:

```typescript
// Registration form
firstNameInput: 'input[placeholder="First Name"], input[placeholder="Nombre"]'
emailInput: 'input[placeholder="Email Address"], input[placeholder="Correo electrónico"]'
countryDropdown: 'select >> nth=4'
termsCheckbox: '#toc'
submitButton: 'button:has-text("Submit"), button:has-text("Enviar")'

// Country-specific fields
phoneNumberInput: 'input[placeholder="Telephone Number"], input[placeholder*="teléfono"]'
regionDropdown: 'select >> nth=5'
```

## Troubleshooting

### Test Timeouts

The Peru/Spanish test can take longer due to network latency. The test suite uses extended timeouts:
- Registration confirmation: 30 seconds
- Modal visibility: 10 seconds

### Element Not Found

If selectors fail, use Playwright's debug mode to inspect:

```bash
npx playwright test --debug
```

Or use the codegen tool to discover new selectors:

```bash
npx playwright codegen https://dreambuilder.shared-pre-prod.30a.dev/client/dreambuilder/?cl=program
```

### Duplicate Element Errors

Some checkboxes and buttons have duplicate elements on the page. Use specific IDs or nth selectors:

```typescript
// Use ID for terms checkbox
'#toc'

// Use nth for dropdowns
'select >> nth=4'  // Country dropdown
'select >> nth=5'  // Region/State dropdown
```
