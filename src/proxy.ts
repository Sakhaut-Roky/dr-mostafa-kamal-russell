import { NextRequest, NextResponse } from "next/server";

const KNOWN_ROUTES = new Set([
  "/",
  "/research",
  "/essays",
  "/books",
  "/engagement",
  "/reading-list",
  "/topics",
  "/about",
  "/contact",
  "/privacy",
  "/admin",
]);

function wantsMarkdown(req: NextRequest): boolean {
  const accept = (req.headers.get("accept") || "").toLowerCase();
  if (!accept.includes("text/markdown")) return false;
  if (!accept.includes("text/html")) return true;
  // Compare position if both present; prefer markdown only if listed before html
  return accept.indexOf("text/markdown") < accept.indexOf("text/html");
}

function isKnownAppPath(pathname: string): boolean {
  if (KNOWN_ROUTES.has(pathname)) return true;
  if (pathname.startsWith("/essays/") && pathname.length > "/essays/".length) {
    return true;
  }
  return false;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip Next internals, static assets, API routes, and machine-readable files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/images/") ||
    pathname === "/llms.txt" ||
    pathname === "/llms-full.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/feed.xml" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/icon.png" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  if (wantsMarkdown(req)) {
    const target = isKnownAppPath(pathname) ? "/llms.txt" : "/api/markdown-404";
    const rewriteUrl = req.nextUrl.clone();
    rewriteUrl.pathname = target;
    rewriteUrl.searchParams.set("from", pathname);
    const res = NextResponse.rewrite(rewriteUrl);
    res.headers.set("Vary", "Accept");
    return res;
  }

  const res = NextResponse.next();
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
