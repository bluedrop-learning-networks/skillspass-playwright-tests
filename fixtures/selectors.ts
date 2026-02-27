/**
 * Selectors for DreamBuilder pages
 * Discovered via agent-browser exploration
 *
 * Note: Many fields have different placeholders in English vs Spanish
 */

export const landingPage = {
  // Header navigation
  languageDropdown: 'select >> nth=0',
  learnerLoginButton: 'button:has-text("Learner Login"), button:has-text("Iniciar sesión")',
  adminLoginButton: 'button:has-text("Admin Login"), button:has-text("Iniciar administrador")',
  faqLink: 'a:has-text("FAQ")',

  // Registration form - using nth selectors to be language-independent
  // Order: First Name, Last Name, Email, Password, Confirm Password
  firstNameInput: 'input[type="text"] >> nth=0',
  lastNameInput: 'input[type="text"] >> nth=1',
  emailInput: 'input[type="text"] >> nth=2',
  passwordInput: 'input[type="password"] >> nth=0',
  showPasswordCheckbox: '#showPassReg',
  confirmPasswordInput: 'input[type="password"] >> nth=1',

  // Alternative selectors with placeholders (English)
  firstNameInputEN: 'input[placeholder="First Name"]',
  lastNameInputEN: 'input[placeholder="Last Name"]',
  emailInputEN: 'input[placeholder="Email Address"]',
  passwordInputEN: 'input[placeholder="Password"]',
  confirmPasswordInputEN: 'input[placeholder="Confirm Password"]',

  // Alternative selectors with placeholders (Spanish)
  firstNameInputES: 'input[placeholder="Nombre"]',
  lastNameInputES: 'input[placeholder="Apellido"]',
  emailInputES: 'input[placeholder="Correo electrónico"]',
  passwordInputES: 'input[placeholder="Crear una contraseña"]',
  confirmPasswordInputES: 'input[placeholder="Confirmar contraseña"]',

  // Program language dropdown (2nd select on page)
  programLanguageDropdown: 'select >> nth=1',

  // Birth date dropdowns
  birthMonthDropdown: 'select >> nth=2',
  birthDayDropdown: 'select >> nth=3',

  // Country dropdown (5th select on page)
  countryDropdown: 'select >> nth=4',

  // Country-specific fields (appear dynamically for Chile/Peru/USA)
  // Placeholders vary by language and country
  phoneNumberInput: 'input[placeholder="Telephone Number"], input[placeholder="Número de teléfono"], input[placeholder*="teléfono"]',
  idNumberInput: 'input[placeholder="ID Number"], input[placeholder="Numero de Identificación"], input[placeholder*="identificación"], input[placeholder*="Documento"]',
  cityInput: 'input[placeholder="City"], input[placeholder="Ciudad"], input[placeholder*="Ciudad de residencia"], input[placeholder*="residencia"]',
  regionDropdown: 'select >> nth=5',

  // USA-specific fields
  stateDropdown: 'select >> nth=5',
  zipCodeInput: 'input[placeholder="Please enter your zip code"], input[placeholder="Ingrese su código postal"]',

  // Terms & Submit
  termsCheckbox: '#toc',
  termsLink: 'a:has-text("I have read the Terms & Conditions"), a:has-text("He leído los Términos y Condiciones")',
  submitButton: 'button:has-text("Submit"), button:has-text("Enviar")',

  // Confirmation modal (English and Spanish variants)
  confirmationModal: {
    containerEN: 'text=Confirm Your Registration Information',
    containerES: 'text=Confirme su información de registro',
    confirmButtonEN: 'button:has-text("Confirm & Register")',
    confirmButtonES: 'button:has-text("Confirmar y registrarse")',
    closeButton: 'button:has-text("Close"), button:has-text("Cerrar")',
  },

  // Success modal (English and Spanish)
  successModal: {
    messageEN: 'text=An email has been sent to the address provided',
    messageES: 'text=Un correo electrónico ha sido enviado',
    okButton: 'button:has-text("Ok")',
  },
};

/**
 * Month values for dropdowns
 * English months have mixed abbreviations
 */
export const months = {
  english: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
  spanish: ['Ene', 'Feb', 'Mar', 'Abr', 'Mayo', 'Junio', 'Julio', 'Ago', 'Sept', 'Oct', 'Nov', 'Dic'],
};

export const loginPage = {
  emailInput: 'input[type="email"], input[placeholder*="Email"], input[placeholder*="Correo"]',
  passwordInput: 'input[type="password"]',
  loginButton: 'button:has-text("Log In"), button:has-text("Iniciar sesión")',
  forgotPasswordLink: 'a:has-text("Forgot"), a:has-text("Olvidé")',
};

export const bd360Dashboard = {
  // Top navigation
  userMenuDropdown: '[data-testid="user-menu"], .user-dropdown, .dropdown >> nth=0',
  settingsLink: 'a:has-text("Settings"), a:has-text("Ajustes")',

  // Left sidebar
  backToTrainingLink: 'a:has-text("back to training"), a:has-text("volver al entrenamiento")',
  toolsLink: 'a:has-text("Tools & Templates"), a:has-text("Herramientas")',
  logoutLink: 'a:has-text("Logout"), a:has-text("Cerrar sesión")',
};

export const settingsPage = {
  privacyModeToggle: '[data-testid="privacy-toggle"], input[type="checkbox"]:near(:text("Privacy"))',
  saveButton: 'button:has-text("Save"), button:has-text("Guardar")',
};

export const confirmationPage = {
  // Email confirmation success page
  successMessage: 'text=Your account has been confirmed, text=Su cuenta ha sido confirmada',
  loginButton: 'button:has-text("Login"), button:has-text("Iniciar sesión")',
};
