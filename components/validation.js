export function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your Email ID.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid Email ID.';
  }
  return '';
}

export function validatePassword(value, minLength = 6) {
  if (!value) {
    return 'Please enter your password.';
  }
  if (value.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return '';
}

export function validateFullName(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your full name.';
  }
  if (trimmed.length < 2) {
    return 'Full name must be at least 2 characters.';
  }
  return '';
}
