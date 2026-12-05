import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang } from "@/i18n/config";

/** English has no prefix: "/services" is served by /en/services, and "/en/…" redirects to the clean URL. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const seg = pathname.split("/")[1];
  const url = req.nextUrl.clone();

  if (seg === defaultLang) {
    url.pathname = pathname.slice(defaultLang.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (isLang(seg)) return NextResponse.next();

  url.pathname = `/${defaultLang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
