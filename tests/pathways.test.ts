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

test("o piloto oferece guia, resposta e revisão sem promover uma fonte", async () => {
  const { aulas, termos } = await import("../src/lessons.ts");
  for (const id of ["validade", "necessidade", "inducao"]) {
    const aula = aulas[id];
    assert.ok(aula.guia && aula.resolucao && aula.limite && aula.revisao);
    for (const key of aula.termos) assert.ok(view("topicos/" + termos[key][3]).topic);
  }
});
