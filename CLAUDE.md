# Instrucoes do projeto

## Contexto

- Esse projeto é um gerenciador de estoque
- É uma api que será executada no nodejs usando o framework nestjs. As informações de banco de dados serão armazenadas no mysql com Prisma.

## Como trabalhar

- Antes de alterar arquivos, leia o codigo e a documentacao relacionados ao pedido.
- Siga os padroes, a estrutura e as ferramentas que ja existirem no projeto.
- Mantenha as alteracoes focadas no pedido; nao reformate nem altere arquivos sem relacao.
- Prefira a solucao mais simples que resolva o problema, sem adicionar dependencias desnecessarias.
- Nao substitua configuracoes, dados ou alteracoes existentes sem necessidade.
- Nunca exponha, copie ou inclua credenciais, tokens ou outros segredos.

## Validacao

- Identifique os testes, linters e comandos de build disponiveis antes de validar.
- Execute as verificacoes mais relevantes para a alteracao e informe claramente os resultados.
- Se uma verificacao nao puder ser executada, explique o motivo; nao afirme que passou.

## Convencoes do projeto

Adicione aqui decisoes duradouras, comandos de desenvolvimento e convencoes especificas deste repositorio.

- `npm run start:dev` — sobe a API em modo watch na porta 3000
- `npm run build` — compila para `dist/`
- `npm run start:prod` — executa o build compilado
