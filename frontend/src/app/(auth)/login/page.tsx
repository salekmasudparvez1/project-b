"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLoginMutation } from "../../../../feature/auth/authApi";
import { Button } from "@/components/ui/button";
import { LoginResponse, LoginSchemaType } from "../../../../feature/auth/type";
import { LoginUserSchema } from "../../../../feature/auth/schema";
import { useAppDispatch } from "../../../../store/hook";
import { setUser } from "../../../../feature/auth/authSlice";

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [loginUser, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginUserSchema),
    defaultValues: {
      username_email_identifier: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginSchemaType) => {
    setServerError(null);
    try {
      const res: LoginResponse = await loginUser({
        username_email_identifier: values.username_email_identifier,
        password: values.password,
      }).unwrap();
      dispatch(setUser({
        user: {
          id: res.user.id,
          full_name: res.user.full_name,
          email: res.user.email,
          username: res.user.username ? res.user.username : null,
          global_role: res.user.global_role,
          phone: res.user.phone ? res.user.phone : null,
        },
      }));
      const next = new URLSearchParams(window.location.search).get("next");
      const nextUrl = next ? new URL(next, window.location.origin) : null;
      const destination =
        nextUrl?.origin === window.location.origin &&
        next?.startsWith("/") &&
        !next.startsWith("//") &&
        !next.includes("\\")
          ? `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`
          : "/dashboard";
      router.replace(destination);
      setServerError(null);
      router.refresh();
    } catch {
      setServerError(
        "Unable to log in. Please check your details and try again.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label
          htmlFor="username_email_identifier"
          className="block text-sm font-medium"
        >
          Username or email
        </label>
        <input
          id="username_email_identifier"
          type="text"
          autoComplete="username"
          className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
          {...register("username_email_identifier")}
        />
        {errors.username_email_identifier && (
          <p className="mt-1 text-xs text-red-600">
            {errors.username_email_identifier.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
          {...register("password")}
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
        )}
      </div>

      {serverError && (
        <p
          className="rounded-md bg-red-50 p-2 text-xs text-red-600"
          role="alert"
        >
          {serverError}
        </p>
      )}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Logging in..." : "Log in"}
      </Button>
    </form>
  );
}
