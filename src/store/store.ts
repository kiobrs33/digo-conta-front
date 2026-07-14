import { configureStore } from "@reduxjs/toolkit";
import { persistedStoreMiddlware } from "./middlewares/persistedStoreMiddlware";
import { authSlice } from "../modules/auth/store/authSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistedStoreMiddlware),
});

// Inferir tipos para TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
