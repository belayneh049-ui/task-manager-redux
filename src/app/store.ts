import { configureStore } from '@reduxjs/toolkit';
import taskReducer from '../features/taskSlice';

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});

// These types are for TypeScript safety
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;