import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged as onFirebaseAuthStateChanged,
  sendPasswordResetEmail as sendFirebasePasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from '@react-native-firebase/auth';

const toUser = firebaseUser =>
  firebaseUser
    ? {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
      }
    : null;

export const signIn = async (email, password) => {
  const credential = await signInWithEmailAndPassword(
    getAuth(),
    email,
    password,
  );
  return toUser(credential.user);
};

export const register = async (email, password) => {
  const credential = await createUserWithEmailAndPassword(
    getAuth(),
    email,
    password,
  );
  return toUser(credential.user);
};

let userSignOut = false;

export const consumeUserSignOut = () => {
  const value = userSignOut;
  userSignOut = false;
  return value;
};

export const signOut = async () => {
  userSignOut = true;
  try {
    await firebaseSignOut(getAuth());
  } catch (error) {
    userSignOut = false;
    throw error;
  }
};

export const sendPasswordResetEmail = email =>
  sendFirebasePasswordResetEmail(getAuth(), email);

export const onAuthStateChanged = (onUser, onError) =>
  onFirebaseAuthStateChanged(
    getAuth(),
    firebaseUser => onUser(toUser(firebaseUser)),
    onError,
  );
