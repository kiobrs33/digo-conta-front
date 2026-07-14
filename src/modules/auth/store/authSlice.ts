// features/auth/authSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { loginThunk } from "./authThunks";
import type { AuthState } from "../types/authTypes";
import { config } from "../../../config/env";

const defaultState: AuthState = {
  isAuthenticated: false,
  isLoading: false,
  refreshToken: "",
  user: {
    id: null,
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    rol: "USER",
  },
};

const initialState: AuthState = (() => {
  const persistedState = localStorage.getItem(config.keyStorage);
  if (persistedState) {
    return JSON.parse(persistedState).auth;
  }
  return defaultState;
})();

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.refreshToken = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.refreshToken = action.payload.data?.refreshToken;
        state.user = action.payload.data?.user;
      })
      .addCase(loginThunk.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { logout } = authSlice.actions;
