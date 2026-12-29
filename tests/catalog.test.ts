import test from "node:test";
import assert from "node:assert/strict";
import { validate, routes, view, topics, disciplines, catalog } from "../src/content.ts";
import raw from "../data/catalog.json" with { type:"json" };

test("todas as rotas abrem diretamente, sem exigir conclusão", () => {
  assert.equal(new Set(routes).size, 1 + disciplines.length + topics.length);
  for (const t of topics) {
    const page = view("topicos/" + t.id);
    assert.equal(page.topic?.id, t.id);
    assert.ok(page.parents.length);
    assert.deepEqual(page.axes, []);
  }
});
test("a grade não duplica disciplinas", () => {
  assert.deepEqual(view("").groups.flat().map(d=>d.id).sort(), disciplines.map(d=>d.id).sort());
});
test("sem materiais a estrutura permanece válida", () => {
  assert.deepEqual(validate({...raw, resources:[]}).resources, []);
});
test("versão incompatível", () => {
  assert.throws(()=>validate({...raw, version:42}));
});
test("identidade de outra plataforma", () => {
  assert.throws(()=>validate({...raw, platform:raw.platform+"-outra"}));
});
test("duplicidade", () => {
  assert.throws(()=>validate({...raw, units:[...raw.units,raw.units[0]]}), /duplicado/);
});
test("período órfão", () => {
  const input = structuredClone(raw);
  input.paths[0].groups[0].push("ausente");
  assert.throws(()=>validate(input), /Período/);
});
test("rejeita dependência circular", () => {
  const sample = {kind:"topic", id:"caso-circular", title:"Teste", prerequisites:["caso-circular"],
    parents:[catalog.units.find(u=>u.kind==="axis")?.id ?? "novo-eixo"]};
  const extra = catalog.units.some(u=>u.kind==="axis") ? [] :
    [{id:"novo-eixo", kind:"axis", title:"Teste", parents:[disciplines[0].id]}];
  assert.throws(()=>validate({...raw, units:[...raw.units,...extra,sample]}), /circular/);
});
test("rejeita relação sem pai", () => {
  const sample = {kind:"topic", id:"sem-pai", title:"Teste", parents:["inexistente"]};
  assert.throws(()=>validate({...raw, units:[...raw.units,sample]}), /Pai inválido/);
});
test("bloqueia aprovação sem evidência", () => {
  const r = {id:"teste", title:"Teste", type:"Livro", author:null, license:null, rights:null,
    language:null, checked:null, url:"https://example.org/", access:"unknown",
    links:[{unit:topics[0]?.id ?? "ausente", role:"essential", reason:"Teste", review:{decision:"approved"}}]};
  assert.throws(()=>validate({...raw, resources:[r]}));
});

test("a recomendação exige parecer além do status HTTP e decisão vigente", () => {
  const review = {
    identification: "confirmed", catalogued: true, availability: "available",
    pedagogy: "passed", academic: "passed", accessibility: "passed",
    rights: "passed", independent: "passed", scope: "full",
    decision: "approved", publication: "recommended",
    evidence: ["Parecer simulado exclusivamente para teste"]
  };
  function check(changes: Partial<typeof review>) {
    return validate({...raw, resources: [{
      id: "obra-teste", author: "Autor de teste", title: "Amostra de teste",
      url: "https://teste.invalid/obra", type: "Livro", license: null,
      rights: "Simulação", language: "pt", checked: "2026-01-01", access: "free",
      links: [{unit: "validade", role: "study", reason: "Caso de teste", review: {...review, ...changes}}]
    }]});
  }
  assert.equal(check({}).resources.length, 1);
  for (const change of [
    {evidence: ["200", "HTTP 200"]}, {decision: "pending"}, {decision: "suspended"},
    {scope: "description"}, {independent: "pending"}, {rights: "failed"}
  ]) assert.throws(() => check(change), /Recurso sem aprovação pública/);
});
