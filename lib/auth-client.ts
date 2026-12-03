import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

import type { auth } from "@/lib/auth";

// Tanpa baseURL: client memakai origin halaman saat ini.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
});
