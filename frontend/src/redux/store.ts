import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import offreReducer from './offreSlice';
import candidatReducer from './candidatSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    offres: offreReducer,
    candidat: candidatReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;