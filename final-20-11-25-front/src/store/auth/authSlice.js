// src/redux/auth/authSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { registerUser, loginUser } from './authThunks';
import { jwtDecode } from 'jwt-decode';

const token = localStorage.getItem('accessToken');
let user = null;

if (token) {
  try {
    const decoded = jwtDecode(token);
    user = {
      id: decoded.id,
      email: decoded.email,
    };
  } catch {
    user = null;
  }
}

const initialState = {
  user,
  token: token || null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // -------- REGISTER --------
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        const token = action.payload.token;
        state.token = token;

        try {
          const decoded = jwtDecode(token);
          state.user = {
            id: decoded.id,
            email: decoded.email,
          };
        } catch {
          state.user = null;
        }

        localStorage.setItem('accessToken', token);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // -------- LOGIN --------
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        const token = action.payload.token;
        state.token = token;

        try {
          const decoded = jwtDecode(token);
          state.user = {
            id: decoded.id,
            email: decoded.email,
          };
        } catch {
          state.user = null;
        }

        localStorage.setItem('accessToken', token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
