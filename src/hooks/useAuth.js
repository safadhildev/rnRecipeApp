import { useSelector } from 'react-redux';
import {
  register,
  sendPasswordResetEmail,
  signIn,
  signOut,
} from '../services/AuthService';
import { selectAuth } from '../store/authSlice';

const useAuth = () => {
  const { status, user, error } = useSelector(selectAuth);
  return {
    status,
    user,
    error,
    signIn,
    register,
    signOut,
    sendPasswordResetEmail,
  };
};

export default useAuth;
