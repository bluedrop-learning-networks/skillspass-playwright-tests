/**
 * Test data configurations for DreamBuilder E2E tests
 */

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  programLanguage: 'English' | 'Español' | 'Both Programs';
  birthMonth: string;
  birthDay: string;
  country: string;
  // Country-specific fields (Chile/Peru)
  phoneNumber?: string;
  idNumber?: string;
  city?: string;
  region?: string;
}

export interface TestConfig {
  language: 'en' | 'es';
  country: 'Chile' | 'Peru' | 'United States';
}

/**
 * Generate a unique email address for testing
 */
export function generateTestEmail(prefix = 'test_user'): string {
  return `${prefix}_${Date.now()}@example.com`;
}

/**
 * Default registration data for English/Chile configuration
 */
export const defaultChileEnglishRegistration: Omit<RegistrationData, 'email'> = {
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
};

/**
 * Default registration data for Spanish/Peru configuration
 */
export const defaultPeruSpanishRegistration: Omit<RegistrationData, 'email'> = {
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
  region: 'Departamento de Lima', // Full region name as it appears in dropdown
};

/**
 * Default registration data for English/USA configuration
 */
export const defaultUSAEnglishRegistration: Omit<RegistrationData, 'email'> = {
  firstName: 'Test',
  lastName: 'User',
  password: 'TestPassword123!',
  programLanguage: 'English',
  birthMonth: 'Jan',
  birthDay: '10',
  country: 'United States',
};

/**
 * Chile regions for dropdown validation
 */
export const chileRegions = [
  'Arica y Parinacota',
  'Tarapacá',
  'Antofagasta',
  'Atacama',
  'Coquimbo',
  'Valparaíso',
  'Metropolitana de Santiago',
  "O'Higgins",
  'Maule',
  'Ñuble',
  'Biobío',
  'La Araucanía',
  'Los Ríos',
  'Los Lagos',
  'Aysén',
  'Magallanes',
];

/**
 * Peru regions for dropdown validation
 */
export const peruRegions = [
  'Amazonas',
  'Áncash',
  'Apurímac',
  'Arequipa',
  'Ayacucho',
  'Cajamarca',
  'Callao',
  'Cusco',
  'Huancavelica',
  'Huánuco',
  'Ica',
  'Junín',
  'La Libertad',
  'Lambayeque',
  'Lima',
  'Loreto',
  'Madre de Dios',
  'Moquegua',
  'Pasco',
  'Piura',
  'Puno',
  'San Martín',
  'Tacna',
  'Tumbes',
  'Ucayali',
];
