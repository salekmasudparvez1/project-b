import { baseApi } from "../../store/api/baseApi";
import { LoginResponse, LoginSchemaType, RegisterSchemaType } from "./type";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginSchemaType>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body: {
          username_email_identifier: body.username_email_identifier,
          password: body.password,
        },
      }),
    }),
    register: builder.mutation<any, RegisterSchemaType>({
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
