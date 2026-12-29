# Dados

- data/site.json centraliza identidade, locale, cor, domínio pendente e tipos de obra.
- data/catalog.json usa version 3 e platform filosofia-livre. Cada grupo de paths[0] ordena disciplinas de um período. parents liga tópico a eixo e eixo a disciplina. prerequisites contém IDs de preparações opcionais. Preserve IDs mesmo ao renomear títulos.
- data/roteiros.json é um complemento editorial local indexado pelo ID do tópico. Contexto e atividade são subtópicos de leitura sem progresso separado. leitura identifica uma candidata. Esta separação evita introduzir campos alheios ao contrato. tests/roteiros.test.ts confere a correspondência.
- resources permanece vazio. Após aprovação, associar a obra por links[].unit, função, justificativa e review conforme o schema. Não inserir dados fictícios para satisfazer campos.

Ementas completas, objetivos específicos adicionais, edição básica e complementar, materiais de apoio e revisão por especialistas estão pendentes para todas as disciplinas.

Na Missão 002, data/planos.json reúne a categoria, a ementa provisória, a justificativa e o referencial indireto por disciplina. Em data/roteiros.json, preparacao relaciona cada ID sugerido ao motivo para a retomada. src/study.ts valida os dois complementos com Zod, sem alterar o schema compartilhado. A referência textual do roteiro é uma pista de pesquisa. O estado desse conjunto é candidato. Uma futura recomendação exige registro independente e evidência em resources.
