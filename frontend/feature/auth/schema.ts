import * as z from "zod";

export const ALLOWED_COUNTRY_CODES = ["+880", "+1", "+44"] as const;
export const PHONE_REGEX = /^\+[1-9]\d{7,14}$/;
export const CreateUserSchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .min(2, { error: "Full name must be at least 2 characters." })
      .max(255, { error: "Full name must be at most 255 characters." }),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(255)
      .pipe(z.email({ error: "Please enter a valid email address." })),
    username: z
      .string()
      .trim()
      .max(255)
      .refine((val) => val === "" || val.length >= 3, {
        error: "Username must be at least 3 characters.",
      })
      .optional(),
    countryCode: z.enum(ALLOWED_COUNTRY_CODES),
    phone: z.string().trim().max(20).optional(),
    password: z
      .string()
      .min(8, { error: "Password must be at least 8 characters." })
      .max(72, { error: "Password must be at most 72 characters." })
      .regex(/[A-Z]/, { error: "Password must include an uppercase letter." })
      .regex(/[a-z]/, { error: "Password must include a lowercase letter." })
      .regex(/\d/, { error: "Password must include a number." }),
  })
  .superRefine((data, ctx) => {
    if (!data.phone) return;

    const raw = data.phone.startsWith("+")
      ? data.phone
      : `${data.countryCode}${data.phone}`;
    const cleaned = raw.replace(/[\s\-()]/g, "");

    if (!ALLOWED_COUNTRY_CODES.some((code) => cleaned.startsWith(code))) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: `Phone must start with one of: ${ALLOWED_COUNTRY_CODES.join(", ")}`,
      });
      return;
    }

    if (!PHONE_REGEX.test(cleaned)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Invalid phone number format.",
      });
    }
  });
export const LoginUserSchema = z.object({
  username_email_identifier: z.string().trim().max(255),
  password: z.string().min(8).max(72),
});
