# Dados

- data/site.json centraliza identidade, locale, cor, domínio pendente e tipos de obra.
- data/catalog.json usa version 3 e platform filosofia-livre. Cada grupo de paths[0] ordena disciplinas de um período. parents liga tópico a eixo e eixo a disciplina. prerequisites contém IDs de preparações opcionais. Preserve IDs mesmo ao renomear títulos.
- data/roteiros.json é um complemento editorial local indexado pelo ID do tópico. Contexto e atividade são subtópicos de leitura sem progresso separado. `leitura` identifica uma candidata, `nivelProposto` registra sua função provisória e `notaEditorial` permite explicitar uma ressalva sobre a edição. Esta separação evita introduzir campos alheios ao contrato. tests/roteiros.test.ts confere a correspondência.
- resources permanece vazio. Após aprovação, associar a obra por links[].unit, função, justificativa e review conforme o schema. Não inserir dados fictícios para satisfazer campos.

As disciplinas têm ementas e objetivos próprios, sujeitos a revisão por especialistas. A conferência de edições e materiais de apoio permanece em andamento.

Na Missão 002, data/planos.json reúne a categoria, a ementa provisória, a justificativa e o referencial indireto por disciplina. Em data/roteiros.json, preparacao relaciona cada ID sugerido ao motivo para a retomada. src/study.ts valida os dois complementos com Zod, sem alterar o schema compartilhado. A referência textual do roteiro é uma pista de pesquisa. O estado desse conjunto é candidato. Uma futura recomendação exige registro independente e evidência em resources.

## Ficha de edição e função da leitura

O catálogo compartilhado v3 continua inalterado. Para os tipos bibliográficos de [site.json](../data/site.json), o perfil local utiliza os pontos de extensão `specific` do recurso e do vínculo. Uma obra pode ter várias edições. Atribua um ID por edição consultada e reutilize esse registro nos tópicos pertinentes. A fila de candidatas permanece separada em roteiros e na [triagem](research/EDICOES.md).

| Campo do recurso | Registro |
|---|---|
| `author`, `title`, `url`, `language` | Autoria, título da edição, endereço HTTPS do exemplar e idioma efetivamente lido. |
| `specific.edition.version` | Identificação da edição, revisão ou versão arquivada. |
| `specific.edition.publisher` | Editora ou instituição responsável pela versão. |
| `specific.edition.year` | Ano da edição, ou `null` se a versão identificada não tiver data. Não substituir pelo ano de composição. |
| `specific.edition.originalLanguage` | Idioma de partida. Registrar a mediação de línguas intermediárias no parecer. |
| `specific.edition.translation` | `null` para texto sem tradução. Para tradução, objeto com `translator` e `rights`, distinguindo o crédito e os direitos específicos dessa versão. |
| `specific.edition.isbn`, `specific.edition.doi` | Identificadores opcionais, quando conferidos. |
| `specific.edition.redistribution` | Opcional. Registrar `status` como `permitted` ou `prohibited` com `evidence` (URL HTTPS) e `terms` (condições). A ausência do campo deixa a permissão indeterminada. |
| `license`, `rights`, `checked` | Registrar licença ou condições verificadas de acesso e uso, além da data de consulta. Não presumir permissão de redistribuição. |

A justificativa e a aprovação pertencem a cada elemento de `links`. O perfil local exige `locator` em cada recomendação. Indique páginas, seção, identificador convencional ou explicitamente a íntegra, se esse for o recorte avaliado. A leitura integral para revisão não define, por si, o trecho indicado ao estudante. Uma edição de Críton pode servir a dois tópicos, com recortes distintos para a analogia médica e para as falas das Leis. O validador verifica o preenchimento, e a revisão editorial confere a localização no exemplar.

Um vínculo `essential` é leitura fundamental. Um vínculo `study` indica leitura complementar ou, com `specific.advanced` igual a `true`, pesquisa avançada. A validação rejeita a classificação simultânea como fundamental e avançada.

Uma mudança de idioma principal exige crédito e direitos de tradução. A comparação de códigos de idioma não pode decidir sozinha se existe tradução. A equipe deve identificar versões intralinguísticas e confirmar a procedência de cada registro. Não preencher a ficha com dados supostos. Se faltar evidência, conservar a candidata fora da seleção. Os testes usam dados sintéticos e não concedem aprovação.
