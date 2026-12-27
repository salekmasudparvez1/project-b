import { bastApi } from "../../store/api/baseApi";
import { LoginSchemaType, RegisterSchemaType } from "./schema";

export const authApi = bastApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<any, LoginSchemaType>({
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
