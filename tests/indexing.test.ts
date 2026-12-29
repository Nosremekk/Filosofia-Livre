import test from "node:test";
import assert from "node:assert/strict";
import { indexing, paths } from "../src/indexing.ts";

test("a prévia sem domínio não anuncia endereços ou indexação", () => {
  assert.match(indexing(null).robots, /Disallow: \/\n/);
  assert.doesNotMatch(indexing(null).sitemap, /<loc>/);
});

test("um domínio de teste gera endereços canônicos distintos", () => {
  const { robots, sitemap } = indexing("https://estudo.invalid");
  assert.match(robots, /Sitemap: https:\/\/estudo\.invalid\/sitemap\.xml/);
  const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(entries.length, new Set(paths).size);
  assert.deepEqual(entries, paths.map(path => "https://estudo.invalid" + path));
});
