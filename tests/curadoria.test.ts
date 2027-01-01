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
  assert.equal(codes.size, 14);
  assert.deepEqual(mapped, codes);
});

test("a grade USP de 15/07/2026 fecha os créditos, as horas e as práticas das obrigatórias", () => {
  const subjects = rows("CURRICULAR_RESEARCH.md", "Código e endereço original");
  let lecture = 0, work = 0, hours = 0, practice = 0;
  for (const [, name, , credits, load] of subjects) {
    assert.match(credits, /^\d+ \+ \d+$/, name);
    assert.match(load, /^\d+ \/ \d+$/, name);
    const [a, t] = credits.split(" + ").map(Number);
    const [h, cp] = load.split(" / ").map(Number);
    assert.ok(cp <= h, name);
    lecture += a;
    work += t;
    hours += h;
    practice += cp;
  }
  assert.deepEqual([lecture, work, hours, practice], [64, 32, 1920, 440]);
});

test("a UFRJ separa as 13 escolhas do bacharelado de Lógica I e da licenciatura", () => {
  const file = "CURRICULAR_RESEARCH.md";
  const groups = rows(file, "Grupo");
  assert.deepEqual(groups.map(([letter]) => letter), Array.from("ABCDEFGHI"));
  const codes = new Set<string>();
  let choices = 0;
  for (const [letter, area, minimum, , alternatives] of groups) {
    assert.equal(Number(minimum), "ABCD".includes(letter) ? 2 : 1, area);
    choices += Number(minimum);
    const options = alternatives.split(", ");
    assert.ok(options.length >= Number(minimum), area);
    for (const code of options) {
      assert.match(code, /^\d{3}$/, area);
      assert.notEqual(code, "361", area);
      assert.ok(!codes.has(code), "Alternativa repetida FCF" + code);
      codes.add(code);
    }
  }
  assert.equal(choices, 13);
  const bachelor = rows(file, "Item");
  const restricted = bachelor.find(([name]) => name === "Escolha restrita");
  assert.ok(restricted);
  assert.deepEqual(restricted.slice(1, 3).map(Number), [choices * 4, choices * 60]);
  function totals(table: string[][]) {
    return [1, 2].map(index => table.reduce((sum, row) => sum + Number(row[index].replaceAll(".", "")), 0));
  }
  assert.deepEqual(totals(bachelor), [158, 2800]);
  assert.deepEqual(totals(rows(file, "Componente")), [167, 3190]);
});

test("os dois usos de cada obra compartilhada têm orientações próprias", () => {
  const topics = rows("research/EDICOES.md", "Obra e vínculos");
  for (const [work] of topics) {
    const ids = Array.from(work.matchAll(/`([^`]+)`/g), match => match[1]);
    const notes = ids.map(id => roteiros[id].notaEditorial);
    assert.ok(notes.every(note => note?.trim()), work);
    assert.equal(new Set(notes).size, ids.length, work);
  }
});

test("a leitura de A queda do céu usa os localizadores do sumário da edição de 2015", () => {
  const { traducao, ensaio } = roteiros;
  assert.equal(traducao.leitura, ensaio.leitura);
  assert.match(traducao.leitura, /cap\. 1 e postscriptum/);
  assert.doesNotMatch(traducao.leitura, /Pacto etnográfico/);
  assert.match(ensaio.notaEditorial ?? "", /Falta consultar o postscriptum/);
});

test("os localizadores da aula de indução correspondem às duas edições de Hume", () => {
  const table = new Map(rows("research/EDICOES.md", "Gutenberg 9662").map(([source, target]) => [source, target]));
  const note = roteiros.inducao.notaEditorial ?? "";
  assert.match(note, /9662/);
  assert.match(note, /Hume Texts Online/);
  const pairs = Array.from(note.matchAll(/(§\d+)\s+(?:corresponde )?a (E \d+\.\d+(?:–\d+)?)/gu));
  const references = [
    ["IV, parte II", "§30", "E 4.17–19"],
    ["IV, parte II", "§31", "E 4.20"],
    ["V, parte I", "§36", "E 5.5–6"]
  ];
  assert.deepEqual(pairs.map(match => match.slice(1)), references.map(([, paragraph, target]) => [paragraph, target]));
  for (const [section, paragraph, target] of references) {
    assert.equal(table.get(section + ", " + paragraph), target);
  }
});

test("optativas de extensão da USP ligam cada programa à ficha do mesmo código", () => {
  const electives = rows("CURRICULAR_RESEARCH.md", "Código da optativa");
  const required = rows("CURRICULAR_RESEARCH.md", "Código e endereço original");
  const codes = new Set<string>();
  for (const [code, syllabus, record, activation, total, extension] of electives) {
    assert.match(code, /^FLF\d{4}$/);
    assert.ok(!required.some(([link]) => link.startsWith("[" + code + "]")), code);
    assert.ok(!codes.has(code), code);
    codes.add(code);
    const pdf = new URL(syllabus.slice(syllabus.indexOf("](") + 2, -1));
    assert.equal(pdf.origin, "https://cdn.fflch.usp.br");
    assert.ok(pdf.pathname.endsWith("/2027-1/2027_1_" + code + ".pdf"), code);
    const url = new URL(record.slice(record.indexOf("](") + 2, -1));
    assert.equal(url.origin + url.pathname, "https://uspdigital.usp.br/jupiterweb/jupDisciplina");
    assert.equal(url.searchParams.get("sgldis"), code);
    assert.equal(url.searchParams.get("codcur"), "8010");
    assert.equal(url.searchParams.get("codhab"), "103");
    assert.match(activation, /^\d{2}\/\d{2}\/\d{4}$/);
    assert.deepEqual([Number(total), Number(extension)], [120, 30], code);
  }
  assert.equal(codes.size, 9);
});
