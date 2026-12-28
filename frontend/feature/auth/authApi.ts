import { baseApi } from "../../store/api/baseApi";
import {
  LoginResponse,
  LoginSchemaType,
  RegisterResponse,
  RegisterSchemaType,
} from "./type";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginSchemaType>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body: new URLSearchParams({
          "Enter your email or username": body.username_email_identifier,
          "Enter your password": body.password,
        }),
      }),
    }),
    register: builder.mutation<RegisterResponse, RegisterSchemaType>({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body: {
          full_name: body.full_name,
          email: body.email,
          username: body.username,
          password: body.password,
          phone: body.phone,
        },
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
