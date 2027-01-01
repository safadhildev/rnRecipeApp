import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { showError } from '../components/Toast';
import {
  consumeUserSignOut,
  onAuthStateChanged,
} from '../services/AuthService';
import { authListenerFailed, authStateChanged } from '../store/authSlice';

const useAuthListener = () => {
  const dispatch = useDispatch();
  const previous = useRef(null);
  useEffect(
    () =>
      onAuthStateChanged(
        user => {
          if (!user) {
            const userInitiated = consumeUserSignOut();
            if (previous.current && !userInitiated) {
              showError('Session expired', 'Please log in again.');
            }
          }
          previous.current = user;
          dispatch(authStateChanged(user));
        },
        error => dispatch(authListenerFailed(error?.code ?? 'unknown')),
      ),
    [dispatch],
  );
};

export default useAuthListener;
