# Missão 002 · relatório de validação e pendências

**Situação em 29/12/2026 pelo relógio da instância** — implementação e testes concluídos para a proposta provisória. A pesquisa documental permanece incompleta. Nenhum site publicado.

## Alcance acadêmico

As [fichas](CURRICULAR_RESEARCH.md) distinguem o relato do mantenedor sobre USP (grade indicada de 15/07/2026), Unicamp (PPC histórico), UFMG (percursos), UFRJ (bacharelado 2024.2), Harvard, Oxford e Cambridge da verificação direta. Nenhuma versão foi confirmada. Tentou-se ainda localizar documentação de Unifesp, UFPR, UFRGS, UFBA, UFPE, UFSC, UFJF, King's e Toronto. O proxy bloqueou os [46 endereços](research/CONSULTAS.md) antes da obtenção do conteúdo. Isso não determina a disponibilidade pública dos sites.

A [matriz](UNIVERSITY_COMPARISON.md) separa menção, integração e exigência. O encontro entre uma leitura histórica, escolhas por área e pesquisa progressiva orienta uma hipótese, sujeita a revisão após leitura das fontes. Estão pendentes códigos, créditos, requisitos por ingresso, ementas oficiais, bibliografias e regras de avaliação.

## Currículo implementado

A [grade](../CURRICULUM.md) relaciona 21 disciplinas, 28 eixos e 28 tópicos. Os [planos](CURRICULUM_JUSTIFICATION.md) registram competências, ementas próprias e razões das 25 preparações opcionais. As 51 unidades originais foram preservadas. A metodologia vai da reconstrução à autoria de ensaios.

| Período | Ênfase da proposta |
|---|---|
| 1 | Introdução, lógica e escrita. |
| 2 | Filosofia antiga e pensamento chinês. |
| 3 | Filosofia medieval e religião, metafísica e pensamento indiano. |
| 4 | Moderna, epistemologia e opção de mente. |
| 5 | Ética, política afro-brasileira e opção de direito. |
| 6 | Ciência, idealismo e crítica social, opção de educação. |
| 7 | Linguagem, fenomenologia e aprofundamento em filosofias africanas e latino-americanas. |
| 8 | Estética com ensaio japonês e pesquisa sobre tradução e autoria yanomami. |

A [nota sobre tradições](PHILOSOPHICAL_TRADITIONS.md) explica os contrastes e limites. Há 28 indicações relativas a 26 obras na [fila bibliográfica](BIBLIOGRAPHY_RESEARCH.md), sem edição catalogada ou aprovada. A [fila audiovisual](research/VIDEO_CANDIDATES.md) contém cinco URLs de vídeos atribuídos à UFJF. Nenhum item foi assistido, validado ou recomendado. Não foram recuperadas playlists. A indicação de leitura não autoriza sua redistribuição.

## Verificação técnica

- npm ci instalou 197 pacotes. npm run verify concluiu 15 testes sem falha ou omissão, validação de 77 unidades, TypeScript e build estático. O caso de controle simulado testa a rejeição de status HTTP isolado, suspensão, escopo insuficiente, revisão pendente e direitos reprovados.
- Servidor local da saída dist. Todas as 51 rotas responderam e os 507 links internos de navegação tiveram destino e fragmentos conferidos. A verificação documental cruzou os 28 tópicos com as indicações e os cinco IDs de vídeo com o enunciado.
- Chromium com Playwright em execução local. Testados salto por Tab e Enter, marcação e recarga, exportação, exclusão, cancelamento e confirmação de importação. Com armazenamento bloqueado houve aviso e marcação temporária. Com JavaScript desligado foi possível passar do seminário ao tópico de tradução e ler a indicação.
- Início, índice, política, historiografia, validade e ensaio sem rolagem horizontal nas larguras 320, 375, 390, 768, 1024 e 1440 px. Zoom nativo de 200% em janela de 1440 px com largura útil e largura de conteúdo de 720 px nas seis páginas. Amostra de teclado e layout, sem auditoria integral de acessibilidade.

## Histórico verificado na branch main

| Etapa | SHA confirmado no GitHub |
|---|---|
| Fichas e comparação | [cb3df47](https://github.com/Nosremekk/Filosofia-Livre/commit/cb3df47401cc6184a172de75abc717bc60972b0f) |
| Currículo e site | [6934c6e](https://github.com/Nosremekk/Filosofia-Livre/commit/6934c6e51fb691bf6cb773f97c373739276312a3) |
| Curadoria preliminar | [dee8850](https://github.com/Nosremekk/Filosofia-Livre/commit/dee8850dc5bddb55e51b75f832bd04f964720556) |

O commit deste relatório e dos testes finais consta do histórico do próprio arquivo. A [próxima etapa](ROADMAP.md) é uma missão de conferência das fontes, com piloto de revisão em lógica e pensamento afro-brasileiro.

---

# Missão 001 · relatório parcial

## Origem e escopo

O destino https://github.com/Nosremekk/Filosofia-Livre apresentou checkout local work sem commits, arquivos ou README. A consulta Git ao remoto foi bem-sucedida e não retornou referências. main foi solicitado, mas não havia branch padrão verificável. O primeiro envio criou a branch main. O GitHub confirmou o [commit inicial](https://github.com/Nosremekk/Filosofia-Livre/commit/d491e7b0d9e686baa99ffaba875d99ec88e5a852) como ponta dessa branch e HEAD remoto. A visibilidade do repositório não foi verificada. O site não foi publicado.

O clone de https://github.com/Nosremekk/Conhecimento-Livre forneceu Astro Acadêmico 0.1.0 em 100dead96439619e2644f5b836d8fe72c90b2a0d. A demonstração original passou em npm run verify e gerou cinco páginas. A [arquitetura](ARCHITECTURE.md) mantém a geração estática e os contratos locais. A adaptação inclui identidade, navegação por períodos, oficina, roteiros e bibliografia candidata.

## Evidência técnica

- Node 24.22.3 e npm 11.19.1. Instalação limpa com npm ci e cache gravável em /tmp/cache. npm audit indicou zero vulnerabilidades conhecidas na consulta.
- npm run verify passou com 11 testes, zero falhas e zero ignorados. Inclui rotas, identidade, duplicação, relações inválidas, ciclos e correspondência entre roteiros e tópicos. Validação Ajv e Zod de 51 unidades, TypeScript e build de 36 páginas concluídos.
- Servidor estático local respondeu nas 36 rotas. Conferidos 330 links de navegação, incluindo fragmentos. Servidor Astro respondeu com o exercício de validade.
- Chromium automatizado localmente com Playwright. Início, índice, disciplina de política e tópico de validade sem excesso de largura em 320, 375, 390, 768, 1024 e 1440 px. Ampliação CSS de 200% em 1440 px sem rolagem horizontal. Zoom nativo de 200% confirmado em perfil temporário do Chromium nas quatro rotas, com 720 px úteis e conteúdo de 720 px em janela de 1440 px.
- Tab e Enter acionaram o salto para o conteúdo. A marcação persistiu ao recarregar. Exportação, exclusão, cancelamento e confirmação de importação passaram. Com armazenamento bloqueado houve aviso e marcação temporária. Sem JavaScript, o seminário abriu o tópico de tradução e exibiu a referência. Verificações amostrais, sem declaração de conformidade WCAG.

## Pendências acadêmicas

Os [alvos e endereços institucionais](CURRICULAR_RESEARCH.md) e as [bibliotecas](../RESEARCH.md) tiveram acesso bloqueado pelo proxy. Nenhuma grade, ementa ou bibliografia institucional pôde ser cotejada. A [matriz de 17 disciplinas, eixos, questões e obras](../CURRICULUM.md) é um protótipo baseado na hipótese fornecida. A [justificativa](CURRICULUM_JUSTIFICATION.md) registra tradições e lacunas. Nenhum recurso externo aprovado. A conclusão depende da [pesquisa e revisão](ROADMAP.md).
