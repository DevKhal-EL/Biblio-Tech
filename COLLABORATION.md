# Guia de Contribuição

Este documento reúne as instruções básicas para configurar o ambiente de desenvolvimento e contribuir com o projeto.

# Visão geral no fluxo

``` 
main
  │
  ├── feat/nome-da-tarefa      → você desenvolve
  │        │
  │        └── Pull Request → colega revisa e aprova
  │                              │
  └──────────────────────────────┘
              merge na main 
```

### Regras principais:

A main é a branch estável do projeto. Ela deve conter apenas código revisado e funcionando.

Ninguém deve fazer push diretamente na main.

Cada tarefa deve ser feita em uma branch própria.

Toda branch deve ser integrada por meio de um pull request.

O pull request deve ser aprovado pelo outro integrante da dupla.

Após o merge, a branch da tarefa deve ser apagada.

---

## 1. Preparação do banco de dados

Abra o MySQL e execute o script de criação do banco de dados que está em:

[schema.sql](./src/back-end/schema.sql)

## 2. Clonar o repositório

Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/DevKhal-EL/Biblioteca-Tech.git
cd Biblio-Tech
```

## 3. Instalar as dependências

Instale as dependências necessárias para executar o projeto:

```bash
npm install
npm install mysql2
npm install dotenv
```

## 4. Configurar as variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado `.env` e configure as credenciais de acesso ao banco de dados:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=coloca_sua_senha
DB_NAME=BIBLIO_TECH
```

Substitua `coloca_sua_senha` pela senha configurada no seu MySQL.

## 5. Testar a conexão com o banco de dados

Execute o arquivo responsável pela conexão:

```bash
node src/back-end/connectionDB.js
```

Se a conexão for estabelecida corretamente, a seguinte mensagem deverá aparecer no terminal:

```text
Connected!
```

Caso ocorra algum erro, verifique as configurações do banco de dados, as credenciais e as dependências instaladas.

## 6. Atualizar a branch main antes de começar

Antes de realizar alterações, atualize sua branch local com as modificações mais recentes do repositório remoto:

```bash
git switch main
git pull origin main
```

Nunca comece uma tarefa a partir de uma versão desatualizada da main.

## 7. Criar uma branch para a tarefa

Crie uma branch com um nome claro, usando um dos prefixos:

- feat/ para nova funcionalidade.

- fix/ para correção de erro.

- docs/ para documentação.

- chore/ para configuração ou manutenção.

**Exemplos**

```bash
git switch -c feat/cadastro-livros
git switch -c fix/conexao-banco
git switch -c docs/atualiza-readme
```

## 8. Desenvolver e commitar as alterações

Depois de fazer as alterações na branch criada, veja o que foi modificado com ``git status``

Adicione apenas os arquivos que foram modificados:

```bash
git add src/back-end/livros.js
git commit -m "feat: cria rota de cadastro de livros"
```

Evite usar git add . sem conferir o git status, pois isso pode incluir arquivos indevidos no commit.

Ao concluir suas atividades, registre as mudanças realizadas em:

## 9. Documentar alterações

Em [DEVELOPMENT_log.md](./docs/specifications/DEVELOPMENT_log.md)
Descreva o que foi desenvolvido, corrigido ou modificado.

## 10. Enviar a branchs para o GitHub

Depois de concluir e revisar suas alterações, utilize os comandos abaixo:

```bash
git push -u origin feat/cadastro-livros
```

## 11. Abrir o pull request

No GitHub:

1. Acesse a página do repositório.
2. Clique em Compare & pull request na faixa amarela que aparece após o push.
3. Confirme:

  - base: main.
  - compare: sua branch, por exemplo feat/cadastro-livros.

4. Escreva um título claro.
5. Descreva o que foi feito e como testar.
6. Clique em Create pull request.

**Modelo de descrição do pull request:**
```md
## O que foi feito
- Implementada a rota de cadastro de livros.
- Adicionada validação dos campos obrigatórios.

## Como testar
1. Executar `npm start`.
2. Acessar a rota `POST /livros`.
3. Enviar um livro com título, autor e ano.

## Arquivos principais alterados
- `src/back-end/livros.js`
- `docs/specifications/DEVELOPMENT_log.md`
```

12. Revisão do colega

O colega deve:
1. Abrir o pull request
2. Conferir a aba Files Changed
3. Ler as alterações e os commits
4. Comentar se houver dúvidas ou problemas
5. Clicar em Review changes
6. Selecionar Approve se estiver pronto
7. Clicar em submit review

Se algo precisar ser corrigido, o revisor deve selecionar Request changes e explicar o que deve ser ajustado. O autor faz as correções na mesma branch, envia novamente com git push, e o pull request é atualizado automaticamente.

O autor do pull request não pode aprovar o próprio PR. Por isso, cada integrante aprova o pull request do outro.

## 13. Fazer o merge

Depois da aprovação:

1. Clique em Merge pull request.
2. Prefira Squash and merge para manter um commit organizado por tarefa
3. Confirme o merge
4. Clique em Delete branch para apagar a branch remota

## 14. Atualizar a ``main`` local

Depois do merge, traga a alteração para o seu computador:

```bash
git switch main
git pull origin main
```

Agora a main local está atualizada com o trabalho integrado.

## Checklist antes de abrir o pull request

A branch foi criada a partir da main atualizada.

O git status mostra apenas arquivos relacionados à tarefa.

O .env e o node_modules não foram commitados.

O código foi testado localmente.

O DEVELOPMENT_log.md foi atualizado.

O pull request tem título e descrição claros.

O pull request aponta para a main.

O colega foi marcado para revisão.

## Checklist da revisão

O código faz o que a descrição promete.

Não há arquivos desnecessários no pull request.

As credenciais do banco não foram expostas.

O projeto continua executando após as alterações.

A documentação foi atualizada.

O revisor aprovou ou solicitou mudanças com justificativa.

## Resumo do fluxo

```bash
# 1. Atualizar a main
git switch main
git pull origin main

# 2. Criar a branch da tarefa
git switch -c feat/minha-tarefa

# 3. Desenvolver e commitar
git status
git add arquivo-alterado
git commit -m "feat: descreve a alteração"

# 4. Enviar para o GitHub
git push -u origin feat/minha-tarefa

# 5. Abrir o pull request para a main
# 6. Colega revisa e aprova
# 7. Fazer o merge e apagar a branch

# 8. Atualizar a main local
git switch main
git pull origin main
``` 

