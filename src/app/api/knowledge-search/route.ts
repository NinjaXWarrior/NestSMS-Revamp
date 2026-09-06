import { NextResponse, type NextRequest } from "next/server";
import { buildSearchIndex, searchFaq } from "@/lib/knowledge-search-index";

/**
 * GET /api/knowledge-search?q=<query>&limit=<n>
 *
 * Searches FAQ articles by title, category, and full body text.
 * The index is built lazily from the content/faq MDX files on first request
 * and then cached in-process — zero cold-start penalty after the first call.
 * Also returns `total` (index size) so the client can display a dynamic count.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = (searchParams.get("q") ?? "").trim();
  const limit = Math.min(Number(searchParams.get("limit") ?? 8), 20);

  const total = buildSearchIndex().length;

  if (!q || q.length < 2) {
    return NextResponse.json({ results: [], total });
  }

  try {
    const results = searchFaq(q, limit);
    return NextResponse.json({ results, total });
  } catch (err) {
    console.error("[knowledge-search] error:", err);
    return NextResponse.json({ results: [], total, error: "Search failed" }, { status: 500 });
  }
}
