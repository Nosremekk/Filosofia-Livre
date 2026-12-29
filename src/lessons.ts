import { z } from "zod";
import { topics } from "./content.ts";
import lessons from "../data/aulas.json" with { type:"json" };
import glossary from "../data/glossario.json" with { type:"json" };

const text = z.string().trim().min(1);
const topic = text.refine(id => topics.some(t => t.id === id));
export const termos = z.record(z.string().regex(/^[a-z]+$/),
  z.tuple([text, text, text, topic])).parse(glossary);
export const aulas = z.record(topic, z.strictObject({
  titulo:text, pergunta:text, desenvolvimento:z.array(text).min(1),
  guia:text, resolucao:text, limite:text, revisao:text,
  termos:z.array(text.refine(id => Object.hasOwn(termos, id))).min(1)
})).parse(lessons);
