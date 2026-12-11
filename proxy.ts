import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";

/**
 * Real 404 status for unknown service slugs.
 *
 * With Cache Components, a dynamic route sends its static shell before the
 * page runs, so notFound() inside the page can only stream a "noindex"
 * not-found page with status 200. Checking the slug here, before rendering
 * starts, lets us return a true 404. Keep this check fast: no fetching.
 */
const knownSlugs = new Set<string>(services.map((s) => s.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !knownSlugs.has(slug)) {
    // Any path with no route renders the prerendered not-found page.
    return NextResponse.rewrite(new URL("/_404", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/services/:slug",
};
