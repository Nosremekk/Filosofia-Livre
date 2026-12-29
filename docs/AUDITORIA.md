# Missão 007 · auditoria interna de 29/12/2026

## Parecer acadêmico e pedagógico

A [revisão por disciplina](COBERTURA.md) confrontou objetivos e atividades das 21 disciplinas. O [piloto](PILOTO.md) delimita o que as três resoluções demonstram. As 25 demais questões têm roteiros de investigação. Nenhuma edição foi verificada diretamente nesta rodada. A leitura fundamental ainda não está disponível como recomendação. Essa lacuna impede o teste completo de aprendizagem com fontes. Não houve revisão independente, participação de especialistas externos ou teste com usuários reais.

Em Chromium, a jornada automatizada partiu do índice para Lógica, abriu a pergunta de validade, exibiu a resolução, passou à trilha de lógica e entrou em necessidade sem requerer marcação. O índice e a disciplina exibem progresso local. A bibliografia permite localizar uma pista e retornar ao problema correspondente. A localização de uma edição aprovada e a compreensão efetiva da atividade continuam sem teste.

Para um teste futuro, pedir a voluntários que encontrem uma disciplina, expliquem o objetivo, distingam sugestão de requisito, identifiquem o estado da leitura, resolvam a atividade e retomem o estudo em outro dispositivo via exportação. Registrar dificuldades com consentimento, sem guardar textos de estudo ou históricos pessoais no repositório.

## Engenharia e integridade

- Node 24.22.3, npm 11.19.1. npm ci instalou 197 pacotes. npm run verify completou 20 testes sem falhas ou omissões, validação de 77 unidades, verificações locais com Zod, TypeScript e build de 59 páginas.
- O servidor estático local respondeu nas 59 rotas. Foram conferidos 1.261 links de navegação e seus fragmentos. O verificador reproduzível `python3 tools/check_static.py` também confere arquivos locais referenciados, IDs, título principal, canonical, robots e sitemap. Requer Python 3.10 ou superior apenas no desenvolvimento.
- Em cópia temporária sem publicação, o domínio reservado https://estudo.invalid gerou 59 entradas absolutas e os respectivos canônicos. O build do checkout continua sem domínio, com sitemap sem URLs, meta noindex e robots restritivo.
- Conclusão de tópico, recarga, totais por disciplina e período, download, exclusão, cancelamento e confirmação de importação passaram. Ao simular armazenamento bloqueado houve aviso e atualização apenas na página. As oito combinações do laboratório produziram os estados esperados.
- npm audit não apontou vulnerabilidades conhecidas no instante da consulta. O lockfile contém dependências com licenças distintas, entre elas MIT, Apache, LGPL, MPL e BSD, incluindo pacotes opcionais de plataforma. A inspeção de metadados não certifica compatibilidade jurídica nem substitui a identificação de componentes efetivamente redistribuídos.

## Acessibilidade

As 59 páginas foram testadas em Chromium nas larguras de 320, 375, 390, 768, 1024 e 1440 px, e em perfil com zoom nativo de 200% (janela de 1440 px, largura útil de 720 px). Não foi observado transbordamento horizontal. A árvore de acessibilidade expôs navegações Principal e Projeto, conteúdo principal e medidor de progresso com nome. Houve um h1 por página. Tab e Enter ativaram o salto para o conteúdo. Sem JavaScript foi possível abrir uma resolução, consultar a atividade em papel e percorrer o seminário até o tópico de tradução.

Faltam leitura de tela assistida, navegação integral por teclado, avaliações de contraste em estados interativos, dispositivos físicos e outros motores. Os testes automatizados não medem carga cognitiva nem garantem conformidade WCAG.

## Privacidade e segurança

O carregamento das 59 rotas no teste não gerou solicitações externas ou exceções de página. Não há fluxo de conta, autenticação, telemetria de estudante ou envio de marcações. O script de progresso guarda IDs no navegador e oferece transferência manual. Os textos de resposta não são coletados. A busca por padrões comuns de credenciais e arquivos ignorados versionados não encontrou ocorrências. Essa verificação não exclui todo segredo possível.

Antes de escolher hospedagem, revisar logs, retenção, HTTPS, tipos MIME e política de cabeçalhos. Não confundir instruções para buscadores com controle de acesso. Confirmar direitos do template, marcas, conteúdo autoral e materiais externos. A recomendação é manter avaliação local.
