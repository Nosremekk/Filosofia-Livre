# Missão 007 · auditoria interna de 29/12/2026

## Parecer acadêmico e pedagógico

A [revisão por disciplina](COBERTURA.md) confrontou objetivos e atividades das 21 disciplinas. O [piloto](PILOTO.md) delimita o que as três resoluções demonstram. As 25 demais questões têm roteiros de investigação. Nenhuma edição foi verificada diretamente nesta rodada. A leitura fundamental ainda não está disponível como recomendação. Essa lacuna impede o teste completo de aprendizagem com fontes. Não houve revisão independente, participação de especialistas externos ou teste com usuários reais.

Em Chromium, a jornada automatizada partiu do índice para Lógica, abriu a pergunta de validade, exibiu a resolução, passou à trilha de lógica e entrou em necessidade sem requerer marcação. O índice e a disciplina exibem progresso local. A bibliografia permite localizar uma pista e retornar ao problema correspondente. A localização de uma edição aprovada e a compreensão efetiva da atividade continuam sem teste.

Para um teste futuro, pedir a voluntários que encontrem uma disciplina, expliquem o objetivo, distingam sugestão de requisito, identifiquem o estado da leitura, resolvam a atividade e retomem o estudo em outro dispositivo via exportação. Registrar dificuldades com consentimento, sem guardar textos de estudo ou históricos pessoais no repositório.

## Engenharia e integridade

- Node 24.22.3, npm 11.19.1. npm ci instalou 197 pacotes. npm run verify completou 21 testes sem falhas ou omissões, validação de 77 unidades, verificações locais com Zod, TypeScript e build de 59 páginas.
- O servidor estático local respondeu nas 59 rotas. Foram conferidos 1.301 links de navegação e seus fragmentos. O verificador reproduzível `python3 tools/check_static.py` também confere arquivos locais referenciados, IDs, título principal, canonical, robots e sitemap. Requer Python 3.10 ou superior apenas no desenvolvimento.
- Em cópia temporária sem publicação, o domínio reservado https://estudo.invalid gerou 59 entradas absolutas e os respectivos canônicos. O build do checkout continua sem domínio, com sitemap sem URLs, meta noindex e robots restritivo.
- Conclusão de tópico, recarga, totais por disciplina e período, download, exclusão, cancelamento e confirmação de importação passaram. Ao simular armazenamento bloqueado houve aviso e atualização apenas na página. As oito combinações do laboratório produziram os estados esperados.
- npm audit não apontou vulnerabilidades conhecidas no instante da consulta. O lockfile contém dependências com licenças distintas, entre elas MIT, Apache, LGPL, MPL e BSD, incluindo pacotes opcionais de plataforma. A inspeção de metadados não certifica compatibilidade jurídica nem substitui a identificação de componentes efetivamente redistribuídos.

## Acessibilidade

As 59 páginas foram testadas em Chromium nas larguras de 320, 375, 390, 768, 1024 e 1440 px, e em perfil com zoom nativo de 200% (janela de 1440 px, largura útil de 720 px). Não foi observado transbordamento horizontal. A árvore de acessibilidade expôs navegações Principal e Projeto, conteúdo principal e medidor de progresso com nome. Houve um h1 por página. Tab e Enter ativaram o salto para o conteúdo. Sem JavaScript foi possível abrir uma resolução, consultar a atividade em papel e percorrer o seminário até o tópico de tradução.

### Continuidade dos estudos

A primeira inspeção identificou 15 tópicos sem vizinho na própria disciplina. A sequência agora segue a ordem dos períodos, das disciplinas e dos eixos, indicando a disciplina e o período de destino. Uma passagem completa em 320 px sem JavaScript visitou os 28 tópicos exatamente uma vez, de virtude a ensaio, e conferiu cada link de retorno. Os atalhos das trilhas continuam disponíveis.

Na amostra de teclado, Tab, Enter e Espaço permitiram acessar o laboratório, construir um contraexemplo, abrir a resolução, registrar progresso, passar de validade a caridade e chegar ao segundo período em prazer. O retorno a caridade também funcionou. O nome acessível da caixa de conclusão passou a incluir o texto visível “Concluído” junto ao título do tópico.

### Verificação automatizada e limites

Em Chromium, axe-core 4.14.1 executado localmente nas 59 páginas com os painéis de detalhes abertos não registrou violações nas regras selecionadas (WCAG 2.0, 2.1 e 2.2, níveis A e AA disponíveis e boas práticas). O ensaio não incorpora a ferramenta ao site. Em seis controles amostrados, o contraste mínimo do texto foi de 8,00 para 1 nos estados normal, sob o ponteiro e com foco. O contorno de foco apresentou pelo menos 7,32 para 1 contra o fundo adjacente. Foram amostrados o botão de entrada, o link da oficina, o primeiro link da navegação principal e os controles de gerenciar, exportar e apagar.

Continuam pendentes o teste assistido com leitor de tela, a avaliação integral dos fluxos, dispositivos físicos e outros motores. A análise automatizada não mede compreensão, não substitui pessoas com deficiência e não certifica conformidade WCAG.

## Privacidade e segurança

O carregamento das 59 rotas no teste não gerou solicitações externas ou exceções de página. Não há fluxo de conta, autenticação, telemetria de estudante ou envio de marcações. O script de progresso guarda IDs no navegador e oferece transferência manual. Os textos de resposta não são coletados. A busca por padrões comuns de credenciais e arquivos ignorados versionados não encontrou ocorrências. Essa verificação não exclui todo segredo possível.

Antes de escolher hospedagem, revisar logs, retenção, HTTPS, tipos MIME e política de cabeçalhos. Não confundir instruções para buscadores com controle de acesso. Confirmar direitos do template, marcas, conteúdo autoral e materiais externos. A recomendação é manter avaliação local.

## Verificação adicional da bibliografia · 30/12/2026

A suíte ampliada passou em 24 testes. O build sem recomendações preservou as 59 páginas e os 1.301 links internos. Em uma cópia isolada, uma edição fictícia de teste foi associada a três tópicos com níveis diferentes. Conferimos na saída gerada os links da bibliografia e da disciplina para a ficha de cada tópico, a preservação do tradutor, dos direitos, do recorte e da data, e a ausência da ficha em um quarto tópico. O catálogo versionado continua sem recursos aprovados. A conferência de uma edição real permanece pendente.
