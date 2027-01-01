const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MIN_PASSWORD_LENGTH = 6;

export const validateEmail = email => {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Enter your email';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email, like name@example.com';
  }
  return null;
};

export const validatePassword = (password, mode) => {
  if (!password) {
    return mode === 'register' ? 'Enter a password' : 'Enter your password';
  }
  if (mode === 'register' && password.length < MIN_PASSWORD_LENGTH) {
    return 'Use at least 6 characters';
  }
  return null;
};
