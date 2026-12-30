import { Ajv2020 } from "ajv/dist/2020.js";
import { default as formats } from "ajv-formats";
import { z } from "zod";
import schema from "../schemas/catalog-v3.schema.json" with { type: "json" };
import source from "../data/catalog.json" with { type: "json" };
import config from "../data/site.json" with { type: "json" };

const ajv = new Ajv2020({ strict: false });
formats(ajv);
const conforms = ajv.compile(schema);
const text = z.string().trim().min(1);
const url = z.url({protocol: /^https$/}).refine(value => {
  const parsed = new URL(value);
  return !parsed.username && !parsed.password && parsed.hostname.includes(".")
    && !/\s/.test(value) && ![...parsed.searchParams.keys()].some(key => /^(utm_|fbclid|gclid)/i.test(key));
});
const settings = z.strictObject({
  name: text, id: text, description: text, area: text,
  domain: url.refine(s => new URL(s).origin === s).nullable(),
  language: z.string().regex(/^[a-z]{2,3}(-[a-zA-Z0-9]+)*$/),
  accent: z.string().regex(/^#[\da-fA-F]{6}$/), types: z.array(text),
  links: z.array(z.strictObject({label:text, url})), license: text, demo: z.boolean()
});
const unit = z.object({
  id:text, title:text, kind:z.enum(["discipline","axis","topic"]),
  parents:z.array(text).default([]), prerequisites:z.array(text).default([]),
  objectives:z.array(text).default([])
});
const review = z.object({
  decision:z.string().optional(), publication:z.string().optional(),
  identification:z.string().optional(), catalogued:z.boolean().optional(),
  availability:z.string().optional(), rights:z.string().optional(),
  academic:z.string().optional(), pedagogy:z.string().optional(),
  independent:z.string().optional(), scope:z.string().optional(),
  accessibility:z.string().optional(), evidence:z.array(text).optional()
});
// Perfil bibliográfico local no ponto de extensão do contrato v3.
const edition = z.strictObject({
  version: text,
  publisher: text,
  year: z.number().int().positive().nullable(),
  originalLanguage: z.string().regex(/^[a-z]{2,3}(-[A-Za-z0-9]+)*$/),
  translation: z.strictObject({translator: text, rights: text}).nullable(),
  redistribution: z.strictObject({
    status: z.enum(["permitted", "prohibited"]),
    evidence: url,
    terms: text
  }).optional(),
  isbn: text.optional(),
  doi: text.optional()
});
const resource = z.object({
  id:text, title:text, author:text.nullable(), url, access:text, language:text.nullable(),
  type:text, checked:text.nullable(), license:text.nullable(), rights:text.nullable(),
  specific: z.object({edition}).optional(),
  links:z.array(z.object({
    unit:text, role:text, reason:text, review, locator:text.optional(),
    specific:z.object({advanced: z.boolean().optional()}).optional()
  }))
});

export const site = settings.parse(config);
export type Unit = z.infer<typeof unit>;

// Perfil local deliberadamente menor que o contrato de intercâmbio.
export function validate(input: unknown) {
  if (!conforms(input)) throw Error(ajv.errorsText(conforms.errors));
  const data = z.object({
    platform:z.literal(site.id), units:z.array(unit).min(1), resources:z.array(resource),
    paths:z.array(z.object({structure:z.literal("periods"),groups:z.array(z.array(text))})).length(1)
  }).parse(input);
  const units = new Map(data.units.map(u => [u.id, u]));
  if (units.size !== data.units.length || new Set(data.resources.map(r => r.id)).size !== data.resources.length)
    throw Error("ID duplicado");
  const done = new Set<string>(), pending = new Set<string>();
  function visit(id:string) {
    if (done.has(id)) return;
    const u = units.get(id);
    if (!u || u.kind !== "topic" || pending.has(id)) throw Error("Pré-requisito inválido ou circular: " + id);
    pending.add(id);
    u.prerequisites.forEach(visit);
    pending.delete(id);
    done.add(id);
  }
  const groups = data.paths[0].groups.flat();
  if (groups.length !== new Set(groups).size ||
      groups.some(id => units.get(id)?.kind !== "discipline")) throw Error("Período inválido");
  for (const u of data.units) {
    if (u.kind === "discipline") {
      if (!groups.includes(u.id) || u.parents.length) throw Error("Disciplina fora da grade: " + u.id);
    } else {
      const expected = u.kind === "axis" ? "discipline" : "axis";
      if (!u.parents.length || u.parents.some(key => units.get(key)?.kind !== expected))
        throw Error("Pai inválido: " + u.id);
    }
    if (u.kind === "topic") visit(u.id);
    else if (u.prerequisites.length) throw Error("Preparação local apenas para tópicos");
  }
  for (const r of data.resources) {
    if (!site.demo && new URL(r.url).hostname === "example.org")
      throw Error("Substitua as obras de demonstração");
    if (!site.types.includes(r.type)) throw Error("Tipo não configurado: " + r.type);
    const seen = new Set<string>();
    for (const link of r.links) {
      if (units.get(link.unit)?.kind !== "topic" || seen.has(link.unit))
        throw Error("Vínculo inválido: " + r.id);
      seen.add(link.unit);
      const v = link.review;
      const demo = site.demo && v.publication === "listed" && v.decision === "pending"
        && new URL(r.url).hostname === "example.org" && link.role === "study";
      if (demo) continue;
      if (!link.locator) throw Error("Recorte ausente: " + r.id + " em " + link.unit);
      const ed = r.specific?.edition;
      if (!ed || !r.language || !(r.rights || r.license))
        throw Error("Edição, idioma ou direitos não identificados: " + r.id);
      if (ed.originalLanguage.split("-")[0] !== r.language.split("-")[0] && !ed.translation)
        throw Error("Tradução sem identificação: " + r.id);
      if (link.role === "essential" && link.specific?.advanced)
        throw Error("Nível bibliográfico conflitante: " + r.id);
      if (v.decision !== "approved" || v.publication !== "recommended" || !v.catalogued ||
          v.identification !== "confirmed" || v.scope !== "full" || v.availability !== "available" ||
          ![v.rights, v.academic, v.pedagogy, v.independent, v.accessibility].every(x=>x==="passed") ||
          !v.evidence?.some(e => !/^(?:http(?:\/[\d.]+)?\s*)?\d{3}(?:\s+ok)?$/i.test(e)) || !r.author || !r.checked ||
          r.access !== "free" || link.role === "curriculum")
        throw Error("Recurso sem aprovação pública: " + r.id);
    }
  }
  if (!site.demo && site.links.some(l => new URL(l.url).hostname === "example.org"))
    throw Error("Substitua os links de demonstração");
  return data;
}

export const readingLevels = ["Leitura fundamental", "Leitura complementar", "Pesquisa avançada"] as const;

export function readingLevel(link: z.infer<typeof resource>["links"][number]) {
  if (link.role === "essential") return readingLevels[0];
  return link.specific?.advanced ? readingLevels[2] : readingLevels[1];
}

export const catalog = validate(source);
export const disciplines = catalog.units.filter(u=>u.kind==="discipline");
export const topics = catalog.units.filter(u=>u.kind==="topic");
export const routes = ["disciplinas", ...disciplines.map(u=>"disciplinas/"+u.id), ...topics.map(u=>"topicos/"+u.id)];
const groups = catalog.paths[0].groups.map(group =>
  group.map(id => disciplines.find(d => d.id === id)!));
const axes = catalog.units.filter(u => u.kind === "axis");
const sections = new Map(disciplines.map(d => [
  d.id,
  axes.filter(axis => axis.parents.includes(d.id))
    .map(axis => ({axis, entries: topics.filter(t => t.parents.includes(axis.id))}))
]));

// A primeira ocorrência curricular define a posição de um tópico compartilhado.
const itinerary = [...new Set(groups.flatMap(group => group.flatMap(d =>
  sections.get(d.id)!.flatMap(a => a.entries))))];

export function view(route:string) {
  const [section, id] = route.split("/");
  const item = catalog.units.find(u=>u.id===id);
  const topic = section === "topicos" ? item : undefined;
  const parents = topic ? groups.flat().filter(d =>
    sections.get(d.id)!.some(a => a.entries.includes(topic))) : [];
  const index = topic ? itinerary.indexOf(topic) : -1;
  return {
    title: item?.title ?? (route ? "Disciplinas" : site.name), item, topic, parents,
    groups, axes: sections.get(id) ?? [],
    requires: topics.filter(t=>topic?.prerequisites.includes(t.id)),
    prev: itinerary[index-1], next: topic ? itinerary[index+1] : undefined,
    materials:catalog.resources.flatMap(r=>r.links.filter(l=>l.unit===id).map(l=>({r,l})))
  };
}
