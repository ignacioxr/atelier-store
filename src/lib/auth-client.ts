import { createAuthClient } from "better-auth/react";

// Same-origin by default; set NEXT_PUBLIC_APP_URL if the API lives elsewhere.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
});
