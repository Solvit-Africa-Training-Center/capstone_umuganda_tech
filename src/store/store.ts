// src/store.ts
import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from '../features/projects/projectSlice';
import authSlice from './slices/authSlice';

export const store = configureStore({
  reducer: {
     auth: authSlice,
    projects: projectsReducer, // <-- this must match 'state.projects'
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
