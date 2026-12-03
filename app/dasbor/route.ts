import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth";
import { homeFor } from "@/lib/authz";

/** Pintu setelah masuk: baca sesi di server, lalu arahkan sesuai peran dan status verifikasi. */
export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  const target = session ? homeFor(session.user) : "/masuk";
  return NextResponse.redirect(new URL(target, request.url));
}
