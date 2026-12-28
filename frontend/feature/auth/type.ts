// {
//   "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMzc4ODI3NS04MjdmLTRjMDMtODhlZS02ZjcyNzUyOTFlY2YiLCJyb2xlIjoiUExBVEZPUk1fQURNSU4iLCJ0eXBlIjoiYWNjZXNzIiwiaWF0IjoxNzk4NDQzMzQ0LCJleHAiOjE3OTg0NDk0MDR9.RcSkTzeRKIUpdY93aQOcmoh_aCzUBVAjOLuwYSSi9u0",
//   "token_type": "bearer",
//   "expires_in": 6060
// }

import * as z from "zod";
import { CreateUserSchema, LoginUserSchema } from "./schema";

export type LoginResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
};
export type LoginSchemaType = z.infer<typeof LoginUserSchema>;
export type RegisterSchemaType = z.infer<typeof CreateUserSchema>;
