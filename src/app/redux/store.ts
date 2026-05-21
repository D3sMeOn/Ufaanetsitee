import { configureStore } from '@reduxjs/toolkit';
import requestReducer from '../../entities/request/model/slice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    request: requestReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
