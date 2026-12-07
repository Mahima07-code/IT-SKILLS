/**
 * Frontend-ready authentication service stubs.
 * Replace the placeholder endpoints and return handling when connecting
 * to your Coaching Institute's backend API.
 */

const REMEMBERED_EMAIL_KEY = 'student_portal_remembered_email';

export function getRememberedEmail() {
  try {
    return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

export function saveRememberedEmail(email, remember) {
  try {
    if (remember && email.trim()) {
      window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim());
    } else {
      window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browser environments.
  }
}

/**
 * Frontend-ready login submission handler.
 * Intended API integration point: POST /api/student/auth/login
 */
export async function loginStudent({ email, password, rememberMe }) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    submitted: true,
    backendConnected: false,
    payload: { email, rememberMe, hasPassword: Boolean(password) },
    message:
      'Login details validated. Backend authentication is not connected yet — wire authService.loginStudent() to your institute API to sign students in.',
  };
}

/**
 * Frontend-ready registration submission handler.
 * Intended API integration point: POST /api/student/auth/register
 */
export async function registerStudent({ fullName, email, password }) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    submitted: true,
    backendConnected: false,
    payload: { fullName, email, hasPassword: Boolean(password) },
    message:
      'Registration details validated. Backend registration is not connected yet — connect authService.registerStudent() to your enrollment API.',
  };
}

/**
 * Frontend-ready password reset request handler.
 * Intended API integration point: POST /api/student/auth/forgot-password
 */
export async function requestPasswordReset({ email }) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    submitted: true,
    backendConnected: false,
    payload: { email },
    message:
      'Reset request validated. Connect authService.requestPasswordReset() to your institute API to send recovery instructions.',
  };
}
