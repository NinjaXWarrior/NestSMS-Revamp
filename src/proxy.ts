import { NextResponse, type NextRequest } from "next/server";

// Dev and prod run the same Docker image, so tell them apart by host: only dev.* is hidden from search engines.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  if (host.startsWith("dev.")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
