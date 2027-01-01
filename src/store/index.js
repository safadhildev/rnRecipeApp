import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import authReducer from './authSlice';
import recipesReducer from './recipesSlice';
import recipeTypesReducer from './recipeTypesSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  recipes: recipesReducer,
  recipeTypes: recipeTypesReducer,
});

const persistConfig = {
  key: 'root',
  version: 1,
  storage: createAsyncStorage('rnRecipeApp'),
  whitelist: ['recipes'],
  timeout: 0,
};

export const store = configureStore({
  reducer: persistReducer(persistConfig, rootReducer),
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
