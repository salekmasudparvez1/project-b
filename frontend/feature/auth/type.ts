import * as z from "zod";
import { CreateUserSchema, LoginUserSchema } from "./schema";

export type LoginResponse = {
  token_type: string;
  expires_in: number;
  user: {
    id: string;
    full_name: string;
    email: string;
    username?: string | null;
    global_role: "PLATFORM_ADMIN" | "USER";
    phone?: string | null;
  };
};
export type LoginSchemaType = z.infer<typeof LoginUserSchema>;
export type RegisterSchemaType = z.infer<typeof CreateUserSchema>;
export type RegisterResponse = {
  message: string;
  user_id: string;
  email: string;
};
