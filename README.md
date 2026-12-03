# Todo List — Frontend

Aplicação web de gerenciamento de tarefas, desenvolvida para facilitar a organização da rotina, o acompanhamento de prazos e a análise da produtividade.

O projeto possui uma interface para gerenciamento de tarefas e comunicação com uma API backend independente.

## Funcionalidades

- **Autenticação:** acesso à aplicação por meio de login.
- **Gerenciamento de tarefas:** criação, consulta, edição e exclusão de tarefas.
- **Controle de conclusão:** concluir e reabrir tarefas.
- **Filtros:** pesquisa por texto, status, prioridade e prazo.
- **Paginação:** organização da listagem de tarefas.
- **Analytics:** visualização de análises relacionadas às tarefas.
- **Insights de produtividade:** acompanhamento de informações que auxiliam na organização e no planejamento.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- HTML5
- CSS3
- ESLint

## Estrutura do projeto

```text
librisca-frontend/
├── public/
├── src/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── routes/
│   └── ...
├── imagens/
├── package.json
├── vite.config.js
└── eslint.config.js
```

## Como executar o projeto

### 1. Pré-requisitos

- Node.js
- npm
- Backend do projeto configurado e em execução para utilizar as funcionalidades que dependem da API.

### 2. Clone o repositório

```bash
git clone https://github.com/Wolfy55/todo-list-frontend.git
```

### 3. Entre na pasta do projeto

```bash
cd todo-list-frontend
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Configure a conexão com o backend

Configure o endereço da API conforme a variável de ambiente utilizada pelo projeto. Utilize um arquivo `.env` local e não publique credenciais ou informações sensíveis no GitHub.

### 6. Execute a aplicação

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para acessar a aplicação.

## Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos gerados serão disponibilizados no diretório `dist/`.

## Backend

O frontend funciona integrado a um projeto backend independente, responsável pelo processamento das operações, autenticação e persistência dos dados.

## Repositório

[GitHub — Todo List Frontend](https://github.com/Wolfy55/todo-list-frontend)

---

**Projeto desenvolvido para fins de estudo e aprimoramento de conhecimentos em desenvolvimento web, React e integração com APIs.**