# Preparação da versão estática

**Parecer atual — manter em avaliação local.** Não há autorização para publicar, alterar DNS ou criar release. O envio ao GitHub preserva o código-fonte. O build local de avaliação está em `dist/`, que não é versionado.

## Lista de conferência

- [x] Instalação limpa, build, testes de dados, rotas, links e experiência básica em navegador.
- [x] Progresso local com importação, exportação e exclusão. Alternativa textual ao laboratório.
- [x] Páginas de apresentação e créditos, privacidade, metodologia, fontes, limitações e bibliografia.
- [x] Canônicos, robots e sitemap testados com domínio reservado em uma cópia de desenvolvimento.
- [ ] Conferir com documentos oficiais as afirmações acadêmicas e rever a progressão quando a evidência exigir.
- [ ] Localizar edições, traduções e comentários gratuitos, documentar direitos e obter revisão independente. Verificar disponibilidade de cada leitura que se pretenda exigir.
- [ ] Completar os lotes didáticos por disciplina. Verificar diversidade interna e precisão de termos e atribuições.
- [ ] Testar com leitores reais, tecnologias assistivas e navegadores adicionais, documentando consentimento e achados.
- [ ] Resolver situação jurídica do template, código, documentação, marcas e contribuições. Conferir avisos das dependências redistribuídas. Definir canais de manutenção e segurança.
- [ ] Avaliar origem, HTTPS, logs de acesso, retenção, privacidade da hospedagem e plano de reversão.
- [ ] Obter decisão específica do mantenedor sobre destino, versão e publicação.

## Reproduzir a avaliação

Na raiz do checkout, com Node 24.14 ou superior da série 24, npm 11 e Python 3.10 ou superior, executar em sequência.

```sh
npm ci
npm run verify
npm audit
python3 tools/check_static.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Conferir a página inicial, a entrada direta em `/topicos/validade/`, as marcas por período, a leitura sem JavaScript e o retorno das trilhas ao tópico. Repetir o teste em largura estreita e a 200%. O servidor Python destina-se à avaliação local.

## Configuração para uma publicação futura autorizada

1. Registrar o commit avaliado, o destino aprovado e a versão anterior, se houver. Preservar a saída anterior fora do diretório de envio.
2. O aplicativo usa caminhos absolutos na raiz da origem. Configurar `domain` em [site.json](../data/site.json) como origem HTTPS sem caminho ou barra final. Não reutilizar o domínio reservado do teste. O valor nulo atual desativa a indexação e mantém o sitemap sem entradas. Isso não restringe acesso.
3. Refazer os comandos de verificação acima. Com domínio configurado, inspecionar os links canônicos, a referência ao sitemap em robots.txt e a correspondência entre sitemap.xml e os HTML gerados. Confirmar que não há arquivos de trabalho ou documentos privados.
4. Somente com autorização, transferir o conteúdo de dist ao serviço estático previsto. Servir index.html por diretório, HTML em UTF-8, CSS e JavaScript com tipos adequados, HTTPS e 404 para caminhos inexistentes. Não enviar o checkout. Não acoplar publicação aos pushes de desenvolvimento.
5. Verificar a partir da origem aprovada páginas internas, recursos estáticos, cabeçalhos, acessibilidade, ausência de rastreadores e persistência local. Se mudar a origem, orientar a exportação antes da troca e importação na nova origem. Uma origem diferente não herda Local Storage.
6. Em caso de regressão, restaurar a saída anterior validada no serviço autorizado, preservar diagnóstico e conferir as mesmas rotas. Na primeira implantação, retirar o artefato com falha conforme o plano aprovado, sem alterar o histórico Git.
