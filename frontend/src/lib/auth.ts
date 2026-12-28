import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const getCurrentUser = cache(async () => {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (!accessToken) {
    redirect("/login");
  }

  const apiUrl = process.env.FASTAPI_INTERNAL_URL;
  if (!apiUrl) {
    throw new Error("FASTAPI_INTERNAL_URL must be configured");
  }

  const response = await fetch(
    `${apiUrl.replace(/\/+$/, "")}/auth/me`,
    {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (response.status === 401) {
    redirect("/login");
  }
  if (!response.ok) {
    throw new Error(`Failed to load current user (${response.status})`);
  }

  return response.json();
});
