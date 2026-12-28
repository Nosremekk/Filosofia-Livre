# Arquitetura

Cópia independente de templates/astro-academic 0.1.0 da revisão [100dead](https://github.com/Nosremekk/Conhecimento-Livre/tree/100dead96439619e2644f5b836d8fe72c90b2a0d/templates/astro-academic). A cópia conserva manifesto npm privado, lockfile, schemas, tokens v1, suíte de origem e mecanismo de progresso. Não depende da árvore central em execução.

O guia NEW_PLATFORM_GUIDE e as notas TEMPLATE_ARCHITECTURE, TEMPLATE_MAINTENANCE, DATA_CONTRACTS, INTEROPERABILITY, SHARED_TOOLING, DESIGN_SYSTEM e DESIGN_TOKENS orientam a adaptação. Conferir mudanças futuras em cópia separada e comparar contratos e tokens antes da migração.

src/content.ts valida JSON Schema v3 com Ajv, perfil local com Zod e relações entre IDs. A rota dinâmica de Astro gera HTML para início, índice, disciplinas e tópicos. A folha local usa os tokens compartilhados com destaque vinho. A oficina inicial conduz ao exercício de validade. HTML contém leitura e navegação. public/progress.js acrescenta persistência local e intercâmbio JSON por plataforma. Sem armazenamento, o estado dura apenas na página.
