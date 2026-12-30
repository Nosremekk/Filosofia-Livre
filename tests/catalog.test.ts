import test from "node:test";
import assert from "node:assert/strict";
import { readingLevel, validate, routes, view, topics, disciplines, catalog } from "../src/content.ts";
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

function sampleResource() {
  const review = {
    identification: "confirmed", catalogued: true, availability: "available",
    pedagogy: "passed", academic: "passed", accessibility: "passed",
    rights: "passed", independent: "passed", scope: "full",
    decision: "approved", publication: "recommended",
    evidence: ["Parecer simulado exclusivamente para teste"]
  };
  return {
    id: "obra-teste", author: "Autor de teste", title: "Amostra de teste",
    url: "https://teste.invalid/obra", type: "Livro", license: null,
    rights: "Simulação", language: "pt-BR", checked: "2026-01-01", access: "free",
    specific: {edition: {
      version: "Exemplar de teste", publisher: "Editora de teste", year: 2025,
      originalLanguage: "pt", translation: null
    }},
    links: [{unit: "validade", role: "study", reason: "Caso de teste", locator: "§ 2", review}]
  };
}

test("a recomendação exige parecer além do status HTTP e decisão vigente", () => {
  const sample = sampleResource();
  function check(changes: Partial<(typeof sample.links)[number]["review"]>) {
    const r = structuredClone(sample);
    Object.assign(r.links[0].review, changes);
    return validate({...raw, resources: [r]});
  }
  assert.equal(check({}).resources.length, 1);
  for (const change of [
    {evidence: ["200", "HTTP 200", "HTTP/1.1 200 OK"]}, {decision: "pending"}, {decision: "suspended"},
    {scope: "description"}, {independent: "pending"}, {rights: "failed"}
  ]) assert.throws(() => check(change), /Recurso sem aprovação pública/);
});

test("exige edição, idioma e condições de uso antes de recomendar", () => {
  const r = sampleResource();
  for (const changes of [{specific: undefined}, {language: null}, {rights: null}]) {
    assert.throws(() => validate({...raw, resources: [{...r, ...changes}]}), /Edição/);
  }
});

test("distingue idioma da edição, autoria e direitos da tradução", () => {
  const r = sampleResource();
  const ed = {...r.specific.edition, originalLanguage: "el"};
  const check = (translation: unknown) => validate({...raw, resources: [
    {...r, specific: {edition: {...ed, translation}}}
  ]});
  assert.throws(() => check(null), /Tradução/);
  assert.throws(() => check({translator: "Teste", rights: " "}));
  assert.throws(() => check({translator: " ", rights: "Teste"}));
  const translation = {translator: "Teste", rights: "Somente consulta"};
  const [book] = check(translation).resources;
  assert.deepEqual(book.specific?.edition.translation, translation);
  assert.equal(book.links[0].locator, "§ 2");
  assert.equal(book.rights, r.rights);
});

test("a mesma edição admite níveis distintos conforme o tópico", () => {
  const r = sampleResource();
  const link = r.links[0];
  const links = [
    {...link, role: "essential"}, {...link, unit: "virtude"},
    {...link, unit: "caridade", specific: {advanced: true}}
  ];
  const book = validate({...raw, resources: [{...r, links}]}).resources[0];
  assert.deepEqual(book.links.map(readingLevel),
    ["Leitura fundamental", "Leitura complementar", "Pesquisa avançada"]);
  assert.throws(() => validate({...raw, resources: [
    {...r, links: [{...links[2], role:"essential"}]}
  ]}), /conflitante/);
});

test("a consulta gratuita independe da permissão de redistribuir", () => {
  const r = sampleResource();
  function check(redistribution?: unknown, access = "free") {
    const edition = {...r.specific.edition, redistribution};
    return validate({...raw, resources: [{...r, access, specific: {edition}}]})
      .resources[0].specific?.edition.redistribution;
  }
  assert.equal(check(), undefined);
  const grant = {status: "permitted", evidence: "https://teste.invalid/termos", terms: "Simulação"};
  assert.deepEqual(check(grant), grant);
  assert.equal(check({...grant, status: "prohibited"})?.status, "prohibited");
  for (const changes of [{status: "free"}, {terms: " "}, {evidence: undefined}, {evidence: "200"}])
    assert.throws(() => check({...grant, ...changes}));
  for (const access of ["paid", "institutional", "partial"]) assert.throws(() => check(grant, access));
});

test("cada uso recomendado de uma edição identifica seu próprio recorte", () => {
  const r = sampleResource();
  const [first] = r.links;
  const check = (locator?: string) => {
    const second = {...first, unit: "caridade", locator};
    return validate({...raw, resources: [{...r, links: [first, second]}]});
  };
  assert.throws(() => check(), /Recorte.*caridade/);
  assert.throws(() => check("   "));
  assert.deepEqual(check("§§ 7–9").resources[0].links.map(l => l.locator), ["§ 2", "§§ 7–9"]);
  assert.equal(check("Artigo integral").resources[0].links[1].locator, "Artigo integral");
});
