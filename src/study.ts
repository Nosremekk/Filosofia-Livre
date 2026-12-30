import { z } from "zod";
import { disciplines, readingLevels, topics } from "./content.ts";
import plans from "../data/planos.json" with { type: "json" };
import notes from "../data/roteiros.json" with { type: "json" };

const text = z.string().trim().min(1);
const plan = z.strictObject({
  formacao: z.enum(["Fundamental", "Histórica", "Sistemática", "Metodológica", "Aprofundamento", "Optativa"]),
  ementa: text,
  justificativa: text,
  referencial: text
});
const note = z.strictObject({
  contexto: text,
  atividade: text,
  leitura: text,
  nivelProposto: z.enum(readingLevels),
  notaEditorial: text.optional(),
  preparacao: z.record(text, text)
});

function checkKeys(records: object, expected: string[], label: string) {
  const keys = Object.keys(records);
  if (keys.length !== expected.length || expected.some(id => !Object.hasOwn(records, id))) {
    throw new Error("Vínculo editorial inválido em " + label);
  }
}

export function validateStudy(inputPlans: unknown, inputNotes: unknown) {
  const planos = z.record(text, plan).parse(inputPlans);
  const roteiros = z.record(text, note).parse(inputNotes);
  checkKeys(planos, disciplines.map(d => d.id), "planos");
  checkKeys(roteiros, topics.map(t => t.id), "roteiros");
  for (const t of topics) checkKeys(roteiros[t.id].preparacao, t.prerequisites, t.id);
  return { planos, roteiros };
}

export const { planos, roteiros } = validateStudy(plans, notes);
