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

test("a navegação linear visita cada tópico uma vez e atravessa os períodos", () => {
  const {groups} = view("");
  const sequence = [...new Set(groups.flatMap(group => group.flatMap(d => topicIds(d.id))))];
  assert.equal(sequence.length, topics.length);
  for (const [index, id] of sequence.entries()) {
    const page = view("topicos/" + id);
    assert.equal(page.prev?.id, sequence[index - 1]);
    assert.equal(page.next?.id, sequence[index + 1]);
  }
  assert.equal(view("topicos/validade").next?.id, "caridade");
  assert.equal(view("topicos/caridade").next?.id, "prazer");
  assert.equal(view("topicos/ensaio").next, undefined);
});

test("as oficinas oferecem um caso próprio, escrita e revisão orientada", () => {
  assert.equal(new Set(oficinas.map(o => o.caso)).size, oficinas.length);
  for (const o of oficinas) {
    assert.ok(o.caso && o.proposta && o.criterio && o.resposta);
    assert.notEqual(o.resposta, o.proposta);
  }
});
