"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Lock,
  User,
  AtSign,
  Phone,
  Check,
} from "lucide-react";
import { useRegisterMutation } from "../../../../feature/auth/authApi";
import { RegisterSchemaType } from "../../../../feature/auth/type";
import {
  ALLOWED_COUNTRY_CODES,
  CreateUserSchema,
} from "../../../../feature/auth/schema";

function getApiErrorMessage(err: unknown): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "data" in err &&
    typeof (err as { data?: unknown }).data === "object" &&
    (err as { data?: unknown }).data !== null
  ) {
    const detail = (err as { data: { detail?: unknown } }).data.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail) && detail[0]?.msg) return String(detail[0].msg);
  }
  return "Registration failed. Please try again.";
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const [registerUser, { isLoading }] = useRegisterMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterSchemaType>({
    resolver: zodResolver(CreateUserSchema),
    mode: "onTouched",
    defaultValues: {
      full_name: "",
      email: "",
      username: "",
      countryCode: "+880",
      phone: "",
      password: "",
    },
  });

  const passwordValue = watch("password") || "";
  const checks = {
    length: passwordValue.length >= 8 && passwordValue.length <= 72,
    upper: /[A-Z]/.test(passwordValue),
    lower: /[a-z]/.test(passwordValue),
    digit: /\d/.test(passwordValue),
  };

  const onSubmit = async (values: RegisterSchemaType) => {
    setServerError(null);

    let cleanedPhone: string | null = null;
    if (values.phone && values.phone.trim()) {
      const raw = values.phone.trim().startsWith("+")
        ? values.phone.trim()
        : `${values.countryCode}${values.phone.trim()}`;
      cleanedPhone = raw.replace(/[\s\-()]/g, "");
    }

    const payload = {
      full_name: values.full_name.trim(),
      email: values.email.trim().toLowerCase(),
      username: values.username?.trim() || null,
      phone: cleanedPhone,
      password: values.password,
    };

    try {
      await registerUser(payload as RegisterSchemaType).unwrap();
      router.push("/login?registered=true");
    } catch (err) {
      setServerError(getApiErrorMessage(err));
    }
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Create your account
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Start managing your SaaS storefront in minutes.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Full Name */}
        <div>
          <label
            htmlFor="full_name"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Full name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="full_name"
              type="text"
              autoComplete="name"
              placeholder="Salek Masud Parvez"
              {...register("full_name")}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
            />
          </div>
          {errors.full_name && (
            <p className="text-xs text-rose-600 mt-1">
              {errors.full_name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...register("email")}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
            />
          </div>
          {errors.email && (
            <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Username (Optional) */}
        <div>
          <label
            htmlFor="username"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Username{" "}
            <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <div className="relative">
            <AtSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="store_owner"
              {...register("username")}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
            />
          </div>
          {errors.username && (
            <p className="text-xs text-rose-600 mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Phone (Optional) */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Phone <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              {...register("countryCode")}
              className="px-2.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400"
            >
              {ALLOWED_COUNTRY_CODES?.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
            <div className="relative flex-1">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="phone"
                type="tel"
                autoComplete="tel-national"
                placeholder="1712345678"
                {...register("phone")}
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
              />
            </div>
          </div>
          {errors.phone && (
            <p className="text-xs text-rose-600 mt-1">{errors.phone.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              {...register("password")}
              className="w-full pl-9 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-rose-600 mt-1">
              {errors.password.message}
            </p>
          )}

          {/* Live Password Requirements */}
          <div className="grid grid-cols-2 gap-1.5 mt-2.5">
            {[
              { ok: checks.length, label: "8–72 characters" },
              { ok: checks.upper, label: "1 uppercase (A-Z)" },
              { ok: checks.lower, label: "1 lowercase (a-z)" },
              { ok: checks.digit, label: "1 number (0-9)" },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-1.5 text-[11px] font-medium ${
                  item.ok ? "text-emerald-600" : "text-slate-400"
                }`}
              >
                <Check className="w-3 h-3" />
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 px-4 bg-slate-900 text-white text-sm font-medium rounded-xl hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 mt-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {isLoading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="text-xs text-center text-slate-500 mt-6">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-slate-900 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
