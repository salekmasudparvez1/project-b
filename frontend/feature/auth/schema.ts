import * as z from "zod";

export const CreateUserSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, { error: "Full name must be at least 2 characters" })
    .max(255, { error: "Full name must be at most 255 characters" }),
  email: z
    .email({ error: "Please enter a valid email address" })
    .trim()
    .toLowerCase()
    .max(255, { error: "Email must be at most 255 characters" }),

  username: z
    .string()
    .trim()
    .min(3, { error: "Username must be at least 3 characters" })
    .max(255, { error: "Username must be at most 255 characters" }),

  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters" })
    .max(72, { error: "Password must be at most 72 characters" }),

  phone: z
    .string()
    .trim()
    .max(20, { error: "Phone number must be at most 20 characters" })
    .optional(),
});

export const LoginUserSchema = z.object({
  username_email_identifier: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, { error: "Username or email is required" })
    .max(255, { error: "Identifier must be at most 255 characters" }),

  password: z
    .string()
    .min(1, { error: "Password is required" })
    .max(72, { error: "Password must be at most 72 characters" }),
});

export type LoginSchemaType = z.infer<typeof LoginUserSchema>;

export type RegisterSchemaType = z.infer<typeof CreateUserSchema>;
