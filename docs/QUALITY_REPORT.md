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
