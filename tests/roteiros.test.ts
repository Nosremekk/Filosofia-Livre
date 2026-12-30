import test from "node:test";
import assert from "node:assert/strict";
import { catalog, topics, view } from "../src/content.ts";
import roteiros from "../data/roteiros.json" with { type: "json" };
import planos from "../data/planos.json" with { type: "json" };
import { validateStudy } from "../src/study.ts";

test("oito períodos com roteiro para cada tópico", () => {
  const groups = catalog.paths[0].groups;
  assert.equal(groups.length, 8);
  assert.ok(groups.every(group => group.length));
  assert.deepEqual(Object.keys(roteiros).sort(), topics.map(t => t.id).sort());
  for (const item of Object.values(roteiros)) {
    for (const field of [item.contexto, item.atividade, item.leitura]) assert.ok(field.trim());
  }
});

test("IDs da primeira versão continuam acessíveis para o progresso salvo", () => {
  const ids = "virtude validade caridade prazer rito necessidade vazio duvida inducao maxima abolicao refutacao alienacao referencia situacao sombra traducao";
  for (const id of ids.split(" ")) assert.equal(view("topicos/" + id).topic?.id, id);
});

test("todo eixo tem tópico e toda disciplina tem eixo", () => {
  for (const id of catalog.paths[0].groups.flat()) {
    const { axes } = view("disciplinas/" + id);
    assert.ok(axes.length && axes.every(a => a.entries.length));
  }
});

test("rejeita plano órfão, justificativa ausente e leitura vazia", () => {
  assert.throws(() => validateStudy({...planos, extra: planos.logica}, roteiros), /planos/);
  const semMotivo = structuredClone(roteiros);
  semMotivo.validade.preparacao = {virtude: "  "};
  assert.throws(() => validateStudy(planos, semMotivo));
  assert.throws(() => validateStudy(planos, {...roteiros, validade: {...roteiros.validade, preparacao: {}}}), /validade/);
  assert.throws(() => validateStudy(planos, {...roteiros, rito: {...roteiros.rito, leitura: ""}}));
});

test("a função proposta da leitura não pode substituir a decisão de curadoria", () => {
  for (const nivelProposto of [undefined, "Aprovada", "Obrigatória"]) {
    const rito = {...roteiros.rito, nivelProposto};
    assert.throws(() => validateStudy(planos, {...roteiros, rito}));
  }
  const {roteiros: revisados} = validateStudy(planos, roteiros);
  assert.equal(revisados.rito.nivelProposto, "Leitura fundamental");
  assert.equal(revisados.validade.nivelProposto, "Leitura complementar");
  assert.equal(revisados.ensaio.nivelProposto, "Pesquisa avançada");
});

test("a nota sobre a tradução inglesa mantém a lacuna em português", () => {
  const { roteiros: notas } = validateStudy(planos, roteiros);
  const nota = notas.virtude.notaEditorial ?? "";
  assert.match(nota, /inglesa de Benjamin Jowett/);
  assert.match(nota, /1643/);
  assert.match(nota, /buscamos uma edição em português com acesso gratuito confirmado/);
  assert.match(nota, /Maura Iglésias/);
  assert.match(nota, /não estabelece permissão de redistribuição no Brasil/);
  assert.throws(() => validateStudy(planos, {...roteiros, virtude: {...roteiros.virtude, notaEditorial: " "}}));
});
