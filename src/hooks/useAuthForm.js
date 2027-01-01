import { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';
import { showError, showSuccess } from '../components/Toast';
import authErrorMessage from '../services/authErrorMessage';
import { validateEmail, validatePassword } from '../services/authValidation';
import useAuth from './useAuth';

const validateField = (field, value, mode) =>
  field === 'email' ? validateEmail(value) : validatePassword(value, mode);

const useAuthForm = mode => {
  const { signIn, register } = useAuth();
  const [values, setValues] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const setField = useCallback(
    (field, value) => {
      setValues(prev => ({ ...prev, [field]: value }));
      setFieldErrors(prev => {
        const current = prev[field];
        if (!current) {
          return prev;
        }
        if (current.server || !validateField(field, value, mode)) {
          const next = { ...prev };
          delete next[field];
          return next;
        }
        return prev;
      });
    },
    [mode],
  );

  const submit = useCallback(async () => {
    Keyboard.dismiss();
    const email = values.email.trim();
    const found = {};
    const emailError = validateEmail(email);
    if (emailError) {
      found.email = { message: emailError, server: false };
    }
    const passwordError = validatePassword(values.password, mode);
    if (passwordError) {
      found.password = { message: passwordError, server: false };
    }
    setFieldErrors(found);
    if (Object.keys(found).length > 0) {
      return;
    }

    setLoading(true);
    try {
      await (mode === 'register' ? register : signIn)(email, values.password);
      if (mode === 'register') {
        showSuccess('Account created', 'Welcome to your recipe book.');
      } else {
        showSuccess('Welcome back', `Logged in as ${email}`);
      }
    } catch (error) {
      const { field, message } = authErrorMessage(error?.code, mode);
      if (field) {
        setFieldErrors({ [field]: { message, server: true } });
      } else {
        showError(
          mode === 'register' ? "Couldn't create account" : "Couldn't log in",
          message,
        );
      }
      setLoading(false);
    }
  }, [values, mode, register, signIn]);

  return {
    values,
    errors: {
      email: fieldErrors.email?.message,
      password: fieldErrors.password?.message,
    },
    loading,
    setField,
    submit,
  };
};

export default useAuthForm;
