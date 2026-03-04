import { configureStore } from '@reduxjs/toolkit';
import { userApi } from '../components/features/api/userApi';
import {leadsApi} from '../components/features/api/leadsApi';
import { automationApi } from '../components/features/api/automationApi';
import authReducer from '../components/features/auth/authSlice';

export const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
    [leadsApi.reducerPath]: leadsApi.reducer,
    [automationApi.reducerPath]:automationApi.reducer,
    auth: authReducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
  .concat(userApi.middleware)
  .concat(leadsApi.middleware)
  .concat(automationApi.middleware),
});

export default store;