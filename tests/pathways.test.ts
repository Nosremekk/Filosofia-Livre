import test from "node:test";
import assert from "node:assert/strict";
import { trilhas, oficinas, topicIds } from "../src/pathways.ts";
import { topics, view } from "../src/content.ts";

test("cada oficina aponta para um tópico do período", () => {
  view("").groups.forEach((group, index) => {
    assert.ok(group.flatMap(d => topicIds(d.id)).includes(oficinas[index].topico));
  });
});

test("trilhas remetem aos mesmos tópicos da grade e incluem todas as áreas", () => {
  const ids = trilhas.flatMap(t => t.sequencia);
  assert.deepEqual(new Set(ids), new Set(topics.map(t => t.id)));
  for (const id of ids) assert.ok(view("topicos/" + id).parents.length);
});
