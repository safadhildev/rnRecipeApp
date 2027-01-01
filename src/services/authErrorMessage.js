const NETWORK = 'No internet connection. Check your connection and try again.';
const TOO_MANY = 'Too many attempts. Wait a few minutes, then try again.';
const GENERIC = 'Something went wrong. Try again.';
const INVALID_EMAIL = 'Enter a valid email, like name@example.com';

const WRONG_CREDENTIALS = [
  'auth/invalid-credential',
  'auth/invalid-login-credentials',
  'auth/wrong-password',
  'auth/user-not-found',
];

const SESSION_ERRORS = [
  'auth/user-token-expired',
  'auth/user-disabled',
  'auth/user-not-found',
];

export const isSessionError = code => SESSION_ERRORS.includes(code);

const authErrorMessage = (code, context = 'login') => {
  if (context === 'reset') {
    switch (code) {
      case 'auth/user-not-found':
        return { field: null, message: null, ok: true };
      case 'auth/invalid-email':
        return { field: 'email', message: INVALID_EMAIL };
      case 'auth/missing-email':
        return { field: 'email', message: 'Enter your email' };
      case 'auth/network-request-failed':
        return { field: null, message: NETWORK };
      case 'auth/too-many-requests':
        return { field: null, message: TOO_MANY };
      default:
        return { field: null, message: GENERIC };
    }
  }

  if (WRONG_CREDENTIALS.includes(code)) {
    return {
      field: null,
      message: "That email and password don't match. Check them and try again.",
    };
  }

  switch (code) {
    case 'auth/email-already-in-use':
      return {
        field: 'email',
        message: 'This email already has an account. Log in instead.',
      };
    case 'auth/weak-password':
      return { field: 'password', message: 'Use at least 6 characters' };
    case 'auth/invalid-email':
      return { field: 'email', message: INVALID_EMAIL };
    case 'auth/missing-password':
      return {
        field: 'password',
        message:
          context === 'register' ? 'Enter a password' : 'Enter your password',
      };
    case 'auth/network-request-failed':
      return { field: null, message: NETWORK };
    case 'auth/too-many-requests':
      return { field: null, message: TOO_MANY };
    case 'auth/user-disabled':
      return { field: null, message: 'This account has been turned off.' };
    default:
      return { field: null, message: GENERIC };
  }
};

export default authErrorMessage;
