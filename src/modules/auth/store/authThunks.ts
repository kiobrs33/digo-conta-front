import { createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import { config } from "../../../config/env";
import type { AuthCredentials } from "../types/authTypes";

// Login thunk
export const loginThunk = createAsyncThunk(
  "auth/login",
  async (credentials: AuthCredentials, thunkAPI) => {
    try {
      const response = await axios.post(
        `${config.apiUrl}/auth/login`,
        credentials
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;

      // Si el error viene con respuesta y tiene mensaje personalizado
      if (axiosError.response?.data?.message) {
        return thunkAPI.rejectWithValue(axiosError.response.data.message);
      }

      // Error genérico
      return thunkAPI.rejectWithValue("Error en la solicitud de login");
    }
  }
);
