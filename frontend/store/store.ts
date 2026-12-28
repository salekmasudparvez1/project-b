import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./api/baseApi";
import dashboardSlice from "../feature/dashboard/dashboardSlice";
import authSlice from "../feature/auth/authSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      dashboard: dashboardSlice,
      auth: authSlice,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });
};
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
