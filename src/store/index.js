import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import sampleRecipes from '../data/sampleRecipes';
import {
  createMigrate,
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

const addSampleImages = state => {
  const entities = state?.recipes?.entities;
  if (!entities) {
    return state;
  }
  const next = { ...entities };
  sampleRecipes.forEach(sample => {
    const saved = next[sample.id];
    if (saved && saved.image == null) {
      next[sample.id] = { ...saved, image: sample.image };
    }
  });
  return { ...state, recipes: { ...state.recipes, entities: next } };
};

const migrations = { 2: addSampleImages };

const persistConfig = {
  key: 'root',
  version: 2,
  migrate: createMigrate(migrations, { debug: false }),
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
