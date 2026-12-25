import assert from "node:assert/strict";
import test from "node:test";
import { buildIndex, matchSearch } from "../lib/search";
import { publicSearchEntries } from "../lib/search-index";
import { GET } from "../app/api/search/route";

test("browser and API preserve ordering and match public metadata identically", async () => {
  const entries = publicSearchEntries();
  const index = buildIndex(entries);
  for (const query of ["", "  ", "seO", "AI", " Context ", "架构", "产品", "模型", "no-hit-0000"]) {
    const q = query.trim().toLowerCase();
    const expected = (q ? entries.filter((item) =>
      [item.title, item.sub, item.badge, item.keywords].join(" ").toLowerCase().includes(q),
    ) : entries.slice(0, 8)).map(({ title, sub, badge, href }) => ({ title, sub, badge, href }));
    const request = new Request(`http://localhost/api/search?q=${encodeURIComponent(query)}`);
    assert.deepEqual(matchSearch(index, query), expected);
    assert.deepEqual(await GET(request).json(), { results: expected });
  }
});
