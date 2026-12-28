import test from "node:test";
import assert from "node:assert/strict";
import { catalog, topics } from "../src/content.ts";
import roteiros from "../data/roteiros.json" with { type: "json" };

test("oito períodos com roteiro para cada tópico", () => {
  const groups = catalog.paths[0].groups;
  assert.equal(groups.length, 8);
  assert.ok(groups.every(group => group.length));
  assert.deepEqual(Object.keys(roteiros).sort(), topics.map(t => t.id).sort());
  for (const item of Object.values(roteiros)) {
    for (const field of [item.contexto, item.atividade, item.leitura]) assert.ok(field.trim());
  }
});
