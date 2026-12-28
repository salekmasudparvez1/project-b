import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  full_name: string;
  username: string | null;
  email: string;
  global_role: "PLATFORM_ADMIN" | "USER";
  phone?: string | null;
}
type AuthState = {
  user: User | null;
};

const initialState: AuthState = {
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ user: User }>) => {
      state.user = action.payload.user;
    },

    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
