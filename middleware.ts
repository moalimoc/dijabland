import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isLocale } from "./lib/i18n";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/fr", request.url));
  }

  const segment = pathname.split("/")[1] ?? "";
  const requestHeaders = new Headers(request.headers);
  if (isLocale(segment)) {
    requestHeaders.set("x-locale", segment);
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next|api|paintings|favicon.ico).*)"],
};
