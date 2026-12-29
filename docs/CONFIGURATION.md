# Configuração de uma plataforma

Edite [site.json](../data/site.json) e [catalog.json](../data/catalog.json). Antes de publicar, substitua todos os exemplos, inclusive nomes de tópicos, referências, links e dados institucionais. Mude `demo` para false apenas depois da revisão. O desenho ilustrativo é restrito à demonstração.

| Campo do site | Uso |
| --- | --- |
| name, description, area | Título, apresentação e área de estudo |
| id | ID durável em minúsculas ASCII com números e hífens entre segmentos. Repetir em platform no catálogo |
| language, domain | Idioma do HTML e origem HTTPS sem barra final ou nula. Os textos da interface começam em português e não são traduzidos automaticamente |
| accent | Cor hexadecimal de seis dígitos. Conferir legibilidade sobre o fundo e contraste com texto branco |
| types | Tipos de obras permitidos. A ordem da biblioteca não indica aprovação |
| links | Lista de objetos label e url para instituições. Usar HTTPS. Substituir example.org antes de desativar a demonstração |
| license | Mensagem pública sobre direitos. Não substitui o arquivo de licença ou a verificação jurídica |

O arquivo de catálogo segue o [schema v3](../schemas/catalog-v3.schema.json) e um perfil menor verificado por [content.ts](../src/content.ts). Manter um percurso por períodos, cada disciplina exatamente uma vez. Ligar cada eixo a disciplinas, cada tópico a eixos. Preparações só entre tópicos, sem ciclos. A sequência de navegação segue os períodos, as disciplinas e os eixos apresentados no índice. A primeira ocorrência define a posição do tópico compartilhado. Os demais contextos continuam acessíveis. A hierarquia profunda fica fora deste perfil.

Os arquivos públicos são uma seleção. Não colocar o histórico privado em extensões. É possível começar com resources vazio. Para publicar uma indicação de estudo, registrar tipo permitido, autoria, URL institucional original, data, acesso gratuito, condições de uso, motivo e vínculo único por tópico. Verificar manualmente a origem e os direitos. O perfil exige identificação confirmada, catalogação, disponibilidade, avaliação pedagógica, acadêmica, independente, acessibilidade e direitos positivos, escopo integral do recorte, evidência, aprovação e recomendação. Nenhum valor substitui uma revisão efetiva. A exceção do modo demo admite somente exemplos pendentes e listados em example.org.

O [schema do arquivo de progresso](../schemas/progress.schema.json) é independente da chave interna. Importações inválidas ou de outra plataforma são recusadas. A prévia exibe IDs ignorados. Limite de 1 MiB. Exportar antes de trocar o domínio. Manter apenas uma plataforma em cada origem. A cor de ação e a folha local podem mudar, preservando foco, contraste, hierarquia e estilos sem scripts.
