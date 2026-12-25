import { getSearchIndex } from "@/lib/search-index";
import { matchSearch } from "@/lib/search";

export function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json(
    { results: matchSearch(getSearchIndex(), q) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
