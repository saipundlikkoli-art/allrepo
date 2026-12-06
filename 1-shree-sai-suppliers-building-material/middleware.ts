import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { onlyHome, underMaintenance } from "@/lib/preview";

export function middleware(request: NextRequest) {
  if (!underMaintenance && !onlyHome) return NextResponse.next();
  const { pathname } = request.nextUrl;
  if (pathname === "/") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|favicon.ico|icon|apple-icon|opengraph-image|.*\\..*).*)"],
};
