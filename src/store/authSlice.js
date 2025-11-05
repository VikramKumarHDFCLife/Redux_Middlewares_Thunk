import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuth: false,
  currentUser: null,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isAuth = true;
      state.currentUser = action.payload;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.isAuth = false;
      state.currentUser = null;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuth = false;
      state.currentUser = null;
      state.error = null;
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;
