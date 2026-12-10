import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { discoverBody, llmsTxt, robotsTxt, sitemapXml } from "./discover.mjs";

describe("discover", () => {
  it("points robots at the sitemap and keeps personal pages out", () => {
    const text = robotsTxt("https://example.test");
    assert.match(text, /User-agent: AhrefsBot/);
    assert.match(text, /Crawl-delay: 11/);
    assert.match(text, /Allow: \//);
    assert.match(text, /Disallow: \/settings/);
    assert.match(text, /Disallow: \/watching/);
    assert.match(text, /Disallow: \/visits/);
    assert.match(text, /Sitemap: https:\/\/example\.test\/sitemap\.xml/);
  });

  it("lists bills and members as absolute addresses", () => {
    const xml = sitemapXml("https://example.test", [{ id: "2026-0001", lastAction: "2026-10-14T14:24:31" }, { id: "" }], [{ id: "806" }]);
    assert.match(xml, /<loc>https:\/\/example\.test\/bill\/2026-0001<\/loc><lastmod>2026-10-14<\/lastmod>/);
    assert.match(xml, /<loc>https:\/\/example\.test\/member\/806<\/loc>/);
    assert.doesNotMatch(xml, /bill\/</);
    assert.match(xml, /<loc>https:\/\/example\.test\/bills<\/loc>/);
  });

  it("tells an agent where a bill lives", () => {
    assert.match(llmsTxt("https://example.test"), /\/bill\/\{year-id\}/);
    assert.equal(discoverBody("/nope", "https://example.test", [], []), null);
  });
});
