import { z } from "zod";
import { topics, view } from "./content.ts";
import paths from "../data/trilhas.json" with { type:"json" };
import workshops from "../data/oficinas.json" with { type:"json" };

const text = z.string().trim().min(1);
const topic = text.refine(id => topics.some(t => t.id === id), "Tópico inexistente");
const unique = (ids: string[]) => new Set(ids).size === ids.length;

export const trilhas = z.array(z.strictObject({
  id: z.string().regex(/^[a-z]+$/),
  titulo: text, objetivo: text,
  sequencia: z.array(topic).min(2).refine(unique, "Etapa repetida")
})).refine(rows => unique(rows.map(r => r.id)), "Trilha repetida").parse(paths);

export const oficinas = z.array(z.strictObject({
  titulo: text, topico: topic, caso: text, proposta: text, criterio: text, resposta: text
})).length(view("").groups.length).parse(workshops);

export function topicIds(id: string) {
  return view("disciplinas/" + id).axes.flatMap(a => a.entries.map(t => t.id));
}
