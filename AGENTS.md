# Filosofia Livre · diretriz permanente de versionamento

Estas instruções valem para todas as tarefas, missões e sessões neste repositório. O histórico persistente fica em [Nosremekk/Filosofia-Livre](https://github.com/Nosremekk/Filosofia-Livre).

## A cada etapa coerente

1. Confira o checkout, a branch, o destino de envio e o estado do Git. Preserve trabalho prévio e alterações de outras tarefas.
2. Execute os testes pertinentes. Para mudanças na aplicação, execute `npm run verify` na raiz. Esse comando inclui testes, validação do catálogo, TypeScript e build estático.
3. Revise arquivos novos e diferenças. Adicione somente os arquivos da etapa e examine `git diff --cached` e `git diff --cached --check`. Exclua dados pessoais, credenciais, tokens de autenticação, arquivos .env, dependências instaladas, saídas de build e temporários.
4. Crie um commit descritivo em português. Confira as referências do remoto oficial e a divergência da branch antes de enviar. Se houver histórico remoto, confirme que a ponta remota está contida no histórico a enviar. Resolva divergências preservando os commits existentes.
5. Envie a etapa validada ao GitHub na branch de trabalho sem esperar o fim da missão. Nunca use push forçado, inclusive com lease, sem autorização expressa. Não sobrescreva commits remotos, contorne proteções ou descarte alterações não revisadas.
6. Confirme o SHA no remoto. Informe branch, commit, testes, estado da sincronização e URL do commit confirmado ao final de cada etapa.

## Falhas e publicação

Se o envio falhar, preserve o trabalho local e o histórico. Diagnostique a causa, informe o mantenedor e registre no relatório o último SHA confirmado no remoto e os commits pendentes. Se não houver confirmação, indique isso explicitamente.

A autorização de sincronização cobre apenas o código e a documentação. Publicar o site, criar releases, alterar DNS ou iniciar implantação em produção exige autorização específica.
