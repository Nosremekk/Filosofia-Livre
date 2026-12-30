import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { roteiros } from "../src/study.ts";

// Extrai só a tabela editorial indicada. Seções narrativas podem evoluir à parte.
function rows(file: string, header: string) {
  const lines = readFileSync(new URL("../docs/" + file, import.meta.url), "utf8").split(/\r?\n/);
  const start = lines.findIndex(line => line.startsWith("| " + header + " |"));
  assert.ok(start >= 0, "Tabela ausente em " + file);
  const result: string[][] = [];
  for (const line of lines.slice(start + 2)) {
    if (!line.startsWith("|")) break;
    result.push(line.split("|").slice(1, -1).map(column => column.trim()));
  }
  return result;
}

test("cada roteiro identifica a mesma obra e recorte da fila bibliográfica", () => {
  const entries = rows("BIBLIOGRAPHY_RESEARCH.md", "Tópico");
  assert.deepEqual(entries.map(([id]) => id).sort(), Object.keys(roteiros).sort());
  for (const [id, work] of entries) assert.equal(work, roteiros[id].leitura, id);
});

test("a triagem cobre cada vínculo uma vez e preserva o nível proposto", () => {
  const levels = new Map([
    ["F", "Leitura fundamental"], ["C", "Leitura complementar"], ["P", "Pesquisa avançada"]
  ]);
  const topics: string[] = [];
  for (const [work, level] of rows("research/EDICOES.md", "Obra e vínculos")) {
    const ids = Array.from(work.matchAll(/`([^`]+)`/g), match => match[1]);
    assert.ok(ids.length && levels.has(level), "Triagem incompleta em " + work);
    for (const id of ids) {
      assert.equal(roteiros[id]?.nivelProposto, levels.get(level), id);
      topics.push(id);
    }
  }
  assert.deepEqual(topics.sort(), Object.keys(roteiros).sort());
});

test("os códigos do quadro da USP apontam para as fichas da habilitação 8010/103", () => {
  const codes = new Set<string>();
  for (const [link] of rows("CURRICULAR_RESEARCH.md", "Código e endereço original")) {
    const parts = link.match(/^\[(FLF\d+)\]\((https:\/\/[^)]+)\)$/);
    assert.ok(parts, "Ficha sem código ou endereço em " + link);
    const [, code, address] = parts;
    const url = new URL(address);
    assert.equal(url.origin + url.pathname, "https://uspdigital.usp.br/jupiterweb/jupDisciplina");
    assert.deepEqual(url.searchParams.getAll("codcur"), ["8010"], code);
    assert.deepEqual(url.searchParams.getAll("codhab"), ["103"], code);
    assert.deepEqual(url.searchParams.getAll("sgldis"), [code], code);
    assert.ok(!codes.has(code), "Ficha repetida em " + code);
    codes.add(code);
  }
  const mapped = new Set<string>();
  for (const [, usp, , problems] of rows("CURRICULUM_JUSTIFICATION.md", "Área a comparar")) {
    for (const code of usp.match(/FLF\d+/g) ?? []) mapped.add(code);
    for (const [, id] of problems.matchAll(/`([^`]+)`/g)) {
      assert.ok(Object.hasOwn(roteiros, id), "Tópico inexistente no quadro de comparação " + id);
    }
  }
  assert.ok(codes.size > 0);
  assert.deepEqual(mapped, codes);
});
