/**
 * Email verification helper using NotificationAPI
 *
 * NotificationAPI Console: https://app.ca.notificationapi.com/
 * Environment ID: eypfsaedvl10j9btmi5apti88d
 */

interface NotificationLog {
  id: string;
  subject: string;
  to: string;
  createdAt: string;
  body?: string;
}

interface EmailConfig {
  apiKey: string;
  environmentId: string;
  baseUrl: string;
}

const DEFAULT_CONFIG: EmailConfig = {
  apiKey: process.env.NOTIFICATION_API_KEY || '',
  environmentId: 'eypfsaedvl10j9btmi5apti88d',
  baseUrl: 'https://api.ca.notificationapi.com',
};

/**
 * Wait for an email to arrive for a specific user
 * @param email - The recipient email address
 * @param subjectContains - Text that should be in the subject
 * @param timeoutMs - Maximum time to wait
 * @returns The matching notification log entry
 */
export async function waitForEmail(
  email: string,
  subjectContains: string,
  timeoutMs: number = 60000,
  config: EmailConfig = DEFAULT_CONFIG
): Promise<NotificationLog | null> {
  const startTime = Date.now();
  const pollInterval = 5000;

  while (Date.now() - startTime < timeoutMs) {
    const logs = await getEmailLogs(email, config);
    const matchingEmail = logs.find((log) => log.subject.includes(subjectContains));

    if (matchingEmail) {
      return matchingEmail;
    }

    await new Promise((resolve) => setTimeout(resolve, pollInterval));
  }

  return null;
}

/**
 * Get email logs for a specific user
 */
async function getEmailLogs(email: string, config: EmailConfig): Promise<NotificationLog[]> {
  // Note: This is a placeholder - the actual API endpoint and authentication
  // will depend on NotificationAPI's specific API
  const url = new URL(`${config.baseUrl}/logs`);
  url.searchParams.set('user', email);
  url.searchParams.set('envId', config.environmentId);

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    console.error('Failed to fetch email logs:', await response.text());
    return [];
  }

  const data = await response.json();
  return data.logs || [];
}

/**
 * Extract confirmation link from email body
 * @param emailBody - The HTML/text body of the email
 * @returns The confirmation URL or null if not found
 */
export function extractConfirmationLink(emailBody: string): string | null {
  // Look for confirmation link patterns
  const patterns = [
    /href="([^"]*confirm[^"]*)"/i,
    /href="([^"]*verify[^"]*)"/i,
    /(https?:\/\/[^\s"<>]*confirm[^\s"<>]*)/i,
    /(https?:\/\/[^\s"<>]*verify[^\s"<>]*)/i,
  ];

  for (const pattern of patterns) {
    const match = emailBody.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

/**
 * Complete email verification flow
 * @param email - The user's email address
 * @param page - Playwright page for navigating to confirmation link
 */
export async function completeEmailVerification(
  email: string,
  page: import('@playwright/test').Page
): Promise<boolean> {
  // Wait for the confirmation email
  const confirmationEmail = await waitForEmail(email, 'Confirm Your Account');

  if (!confirmationEmail || !confirmationEmail.body) {
    console.error('Confirmation email not found');
    return false;
  }

  // Extract the confirmation link
  const confirmationLink = extractConfirmationLink(confirmationEmail.body);

  if (!confirmationLink) {
    console.error('Confirmation link not found in email body');
    return false;
  }

  // Navigate to confirmation link
  await page.goto(confirmationLink);
  await page.waitForLoadState('networkidle');

  // Check for success message
  const successVisible = await page.locator('text=Your account has been confirmed').isVisible();

  return successVisible;
}

/**
 * Alternative: Manual email check via Mailtrap/NotificationAPI console
 *
 * For manual testing, navigate to:
 * https://app.ca.notificationapi.com/k51ldab6hb5vv9qvfnetcere9v/logsV2
 *
 * Filter by:
 * - User email
 * - Environment: eypfsaedvl10j9btmi5apti88d
 * - Subject: "Confirm Your Account"
 */
export const MANUAL_EMAIL_CHECK_URL =
  'https://app.ca.notificationapi.com/k51ldab6hb5vv9qvfnetcere9v/logsV2?envId=eypfsaedvl10j9btmi5apti88d';
