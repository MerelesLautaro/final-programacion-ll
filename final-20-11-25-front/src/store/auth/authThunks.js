// src/redux/auth/authThunks.js
import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { LOGIN_URL, REGISTER_URL } from '../../utils/constants';

// Registrar usuario
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post(REGISTER_URL, formData);
      return response.data; // { accessToken, refreshToken }
    } catch (error) {
      const backendMessage = error.response?.data?.error || 'Error al registrarse';
      return rejectWithValue(backendMessage);
    }
  }
);

// Login usuario
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post(LOGIN_URL, credentials);
      return response.data;
    } catch (error) {
      const backendMessage = error.response?.data?.error || 'Error al iniciar sesión';
      return rejectWithValue(backendMessage);
    }
  }
);
