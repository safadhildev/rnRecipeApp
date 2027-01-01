import { createSlice } from '@reduxjs/toolkit';

const initialState = { status: 'restoring', user: null, error: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStateChanged: (state, action) => {
      state.user = action.payload;
      state.status = action.payload ? 'signedIn' : 'signedOut';
      state.error = null;
    },
    authListenerFailed: (state, action) => {
      state.user = null;
      state.status = 'signedOut';
      state.error = action.payload;
    },
  },
});

export const { authStateChanged, authListenerFailed } = authSlice.actions;

export const selectAuth = state => state.auth;

export default authSlice.reducer;
