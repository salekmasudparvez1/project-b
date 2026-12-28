import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  email: string;
  role: string;
}
type AuthState = {
  isInitialized: boolean;
  user: User | null;
  access_token: string | null;
};

const initialState: AuthState = {
  isInitialized: false,
  user: null,
  access_token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; access_token: string }>,
    ) => {
      state.access_token = action.payload.access_token;
      if (action.payload.user) {
        state.user = action.payload.user;
      }
      state.isInitialized = true;
    },
    logout: (state) => {
      state.access_token = null;
      state.user = null;
      state.isInitialized = true;
    },
    setInitialized: (state) => {
      state.isInitialized = true;
    },
  },
});

export const { setCredentials, logout, setInitialized } = authSlice.actions;
export default authSlice.reducer;
