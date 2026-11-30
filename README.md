# Librisca — gerenciador de tarefas

Aplicação web de lista de tarefas desenvolvida como projeto de estudo com React e Vite. O app reúne páginas públicas, cadastro e login, uma área autenticada para organizar tarefas e um painel com indicadores de produtividade. A interface usa componentes reutilizáveis, estilos CSS Modules e tokens visuais.

> **Armazenamento de demonstração:** a autenticação e as tarefas são simuladas no navegador com `localStorage`. Não há API ou servidor de dados conectado. Os dados ficam no dispositivo e navegador em que foram criados.

## Índice

- [Tecnologias](#tecnologias)
- [Executar o projeto](#executar-o-projeto)
- [Páginas e rotas](#páginas-e-rotas)
- [Componentes](#componentes)
- [Autenticação e navegação](#autenticação-e-navegação)
- [Tarefas e analytics](#tarefas-e-analytics)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Estilos e identidade visual](#estilos-e-identidade-visual)
- [Limitações e integração futura](#limitações-e-integração-futura)

## Tecnologias

- **React 19** para a interface e composição dos componentes.
- **Vite 8** para desenvolvimento local e geração do pacote de produção.
- **React Router 7** para rotas aninhadas e navegação.
- **React Hook Form** e **Zod** para formulários e validação declarativa.
- **Lucide React** para ícones.
- **CSS Modules** para estilos locais por página e componente.
- **Work Sans** (e tokens tipográficos preparados para Fraunces) para tipografia.

## Executar o projeto

Pré-requisito: Node.js e npm instalados.

```bash
cd librisca-frontend
npm install
npm run dev
```

O Vite informa no terminal o endereço local, normalmente `http://localhost:5173`.

Comandos disponíveis no `package.json`:

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Serve localmente o conteúdo já gerado em `dist/`. |
| `npm run lint` | Executa o ESLint nos arquivos do projeto. |

## Páginas e rotas

As rotas são declaradas em `src/routes/routeConfig.jsx`, montadas por `src/routes/appRoutes.jsx` e disponibilizadas pelo `App` dentro do `AuthProvider`.

| Rota | Página | Acesso | Descrição |
| --- | --- | --- | --- |
| `/` | `LandingPage` | Público | Página inicial de apresentação, composta por hero, funcionalidades, benefícios, chamada para ação e rodapé. |
| `/about` | `About` | Público | Apresenta o propósito didático do projeto e conceitos praticados, como componentes, hooks, roteamento, autenticação, tarefas e analytics. |
| `/login` | `LoginPage` | Público | Envolve e apresenta o formulário de entrada. |
| `/register` | `RegisterPage` | Público | Envolve o formulário de criação de conta e aceite dos termos. |
| `/password-recovery` | `PasswordRecoveryPage` | Público | Apresenta o formulário de recuperação de senha. |
| `/dashboard` | `DashboardPage` | Autenticado | Mostra saudação, totais de tarefas e uma seleção de próximas tarefas. |
| `/tasks` | `TasksPage` | Autenticado | Permite criar, pesquisar, filtrar, ordenar, concluir, editar e excluir tarefas. |
| `/analytics` | `AnalyticsPage` | Autenticado | Exibe taxa de conclusão, tarefas concluídas nos últimos sete dias e pendências por prioridade. |
| Qualquer rota não encontrada | `NotFoundPage` | Público | Página 404 com link para voltar ao início. |

As rotas públicas compartilham `PublicLayout`. As rotas privadas são envolvidas por `RequireAuth` e `AuthenticatedLayout`. Erros de rota são encaminhados a `RouteErrorBoundary`.

### Detalhes das páginas

- **LandingPage:** organiza os cinco blocos de conteúdo da apresentação do produto; os blocos são componentes próprios para facilitar edição e reutilização.
- **About:** usa `Card` e uma lista de conceitos acompanhados de ícones.
- **LoginPage:** centraliza `LoginForm`; o contexto de autenticação verifica os dados e mantém a sessão simulada.
- **RegisterPage:** centraliza `RegisterForm`, que coleta nome, e-mail, senha, confirmação e aceite dos termos.
- **PasswordRecoveryPage:** apresenta `PasswordRecoveryForm` para o fluxo de recuperação demonstrativo.
- **DashboardPage:** calcula total, pendentes, concluídas e atrasadas, além de selecionar até cinco tarefas pendentes ordenadas pelo prazo.
- **TasksPage:** mantém o estado dos filtros, integra `TaskForm`, `TaskFilters` e `TaskList` e atualiza os dados após operações.
- **AnalyticsPage:** resume o conjunto de tarefas do usuário em cartões e gráficos de barras montados em HTML/CSS.
- **NotFoundPage:** informa que o endereço não existe e fornece navegação para a página inicial.

## Componentes

Os componentes de interface ficam em `src/components`. Cada componente visual tem, em geral, um arquivo CSS Module correspondente em `src/styles/components`.

### Layout e navegação

| Componente | Responsabilidade |
| --- | --- |
| `PublicLayout` | Estrutura compartilhada pelas rotas públicas e ponto de renderização das páginas filhas. |
| `AuthenticatedLayout` | Estrutura da área autenticada, incluindo navegação e conteúdo das rotas privadas. |
| `Header` | Cabeçalho usado na navegação pública. |
| `Sidebar` | Navegação lateral para Painel, Tarefas e Analytics; também oferece ação de sair. |
| `RouteErrorBoundary` | Interface de contingência quando ocorre um erro ao carregar uma rota. |
| `PageStateBoundary` | Padroniza os estados de carregamento, erro e conteúdo de páginas que buscam dados. |

### Elementos básicos de interface

| Componente | Responsabilidade |
| --- | --- |
| `Button` | Botão reutilizável com variantes visuais, tamanhos e repasse de atributos nativos. |
| `Input` | Campo de formulário com label, indicação de erro e suporte a `ref`. |
| `Select` | Campo de seleção com label, opções, estado de erro e suporte a `ref`. |
| `Card` | Superfície reutilizável para agrupar conteúdo, aceitando classes e propriedades adicionais. |
| `Badge` | Etiqueta visual genérica com tons configuráveis. |
| `PriorityBadge` | Etiqueta que representa a prioridade de uma tarefa. |
| `Modal` | Janela modal controlada pelas propriedades `open` e `onClose`, com título e conteúdo. |
| `EmptyState` | Estado vazio com ícone, título, descrição e ação opcional. |
| `StatCard` | Cartão de indicador com ícone, rótulo, valor e tom visual. |

### Formulários e conta

| Componente | Responsabilidade |
| --- | --- |
| `LoginForm` | Coleta credenciais, apresenta erros e inicia sessão pelo contexto de autenticação. |
| `RegisterForm` | Valida e envia dados de cadastro; permite abrir os termos de uso. |
| `PasswordRecoveryForm` | Formulário de recuperação de senha para o fluxo demonstrativo. |
| `TermsOfUseModal` | Apresenta os termos de uso dentro de `Modal`. |

### Página inicial

| Componente | Responsabilidade |
| --- | --- |
| `LandingHero` | Seção principal de apresentação e entrada para os fluxos do app. |
| `LandingFeatures` | Lista as principais funcionalidades. |
| `LandingBenefits` | Descreve benefícios do uso do produto. |
| `LandingCTA` | Chamada para ação no fim da apresentação. |
| `LandingFooter` | Rodapé da página inicial. |

### Tarefas

| Componente | Responsabilidade |
| --- | --- |
| `TaskForm` | Formulário de criação e edição com título, prioridade e prazo. |
| `TaskFilters` | Campos de busca, status, prioridade e ordenação da lista. |
| `TaskList` | Renderiza cartões de tarefas ou o estado vazio adequado. |
| `TaskCard` | Exibe uma tarefa e oferece ações para alternar status, editar e excluir. A edição e a confirmação de exclusão usam modal. |

## Autenticação e navegação

`src/context/AuthContext.jsx` disponibiliza `AuthProvider` e o hook `useAuth`. O contexto expõe o usuário atual, o estado de carregamento, `login`, `logout` e `register`. `src/context/AuthStorage.js` persiste o identificador da sessão no `localStorage`. `RequireAuth` impede o acesso às rotas privadas sem sessão.

Os serviços de usuário e tarefa são separados da interface:

- `src/services/userService.js`: procura usuário, verifica credenciais e cria contas.
- `src/services/taskService.js`: lista tarefas por usuário e implementa criação, atualização e remoção.
- `src/services/mockStorage.js`: centraliza leitura e gravação das coleções, dados iniciais, atraso simulado e geração de IDs.

O armazenamento usa chaves com prefixo `todolist:mock:` para coleções e `todolist:section` para a sessão. O serviço inclui uma conta de demonstração (`demo@todolist.com`, senha `demo123`) como fixture inicial, quando a coleção de usuários ainda não existe no navegador.

## Tarefas e analytics

Uma tarefa possui identificador, usuário associado, título, status, prioridade, prazo opcional e datas de criação, atualização e conclusão. Os níveis de prioridade usados pelo serviço são `urgent`, `high`, `medium` e `low`; os status são `pending` e `completed` no modelo de dados do serviço.

Os hooks em `src/Hooks` encapsulam operações e carregamento de tarefas. A página de tarefas envia filtros para a camada de consulta; a busca só considera termos com pelo menos três caracteres. O painel e analytics derivam seus indicadores das tarefas carregadas.

`src/Utils/task.js` agrupa funções utilitárias relacionadas a prazo, como formatação e identificação de atraso.

## Estrutura de pastas

```text
librisca-frontend/
├── public/                 # Arquivos públicos, favicon e sprite de ícones
├── src/
│   ├── assets/              # Imagens e assets importados pela aplicação
│   ├── components/          # Componentes reutilizáveis e layouts
│   ├── context/             # Estado global de autenticação e persistência da sessão
│   ├── Hooks/               # Hooks para operações e consulta de tarefas
│   ├── pages/               # Componentes de página associados às rotas
│   ├── routes/              # Configuração do React Router e proteção de rotas
│   ├── services/            # Serviços de usuário, tarefas e armazenamento simulado
│   ├── styles/
│   │   ├── components/      # CSS Modules de componentes
│   │   ├── pages/           # CSS Modules de páginas
│   │   └── tokens/          # Cores, tipografia, espaçamento e efeitos
│   ├── Utils/               # Funções utilitárias
│   ├── App.jsx              # Provedores e rotas da aplicação
│   └── main.jsx             # Entrada React/Vite
├── index.html
├── package.json
└── vite.config.js
```

## Estilos e identidade visual

`src/styles/index.css` reúne os estilos globais e importa os tokens CSS de `src/styles/tokens`. Os arquivos `.module.css` isolam estilos de páginas e componentes. Os assets de marca adicionais estão na pasta `imagens/` na raiz do repositório.

### Paleta de cores

As cores são definidas como propriedades CSS em `src/styles/tokens/colors.css`. Prefira os nomes semânticos (`--primary`, `--surface`, `--text-muted`) nos estilos, em vez de repetir valores hexadecimais.

#### Cores principais

| Cor | HEX | Token | Uso |
| --- | --- | --- | --- |
| Marrom médio | `#592A0F` | `--primary` | Ações principais e destaques. |
| Marrom escuro | `#3F1B06` | `--primary-pressed` | Estado pressionado da cor principal. |
| Bege areia | `#BFA58E` | `--secondary` | Ações secundárias e elementos de apoio. |
| Bege complementar escuro | `#A7876B` | `--secondary-pressed` | Estado pressionado da cor secundária. |

#### Cores neutras

| Cor | HEX | Token | Uso |
| --- | --- | --- | --- |
| Bege claro | `#F2E5D5` | `--background` | Fundo geral da página. |
| Bege areia | `#F3DFC8` | `--surface` | Cards e seções. |
| Linho | `#F8F1E7` | `--surface-raised` | Superfícies elevadas, como modais. |
| Café escuro | `#261307` | `--on-surface` | Títulos e texto principal. |
| Marrom claro | `#8C5B3F` | `--on-surface-muted` | Descrições e texto secundário. |
| Marrom médio | `#592A0F` | `--outline` | Bordas e contornos. |

#### Cores de estado

| Estado | HEX | Token | Uso |
| --- | --- | --- | --- |
| Oliva | `#5B7B5A` | `--success` | Ações e informações bem-sucedidas. |
| Âmbar | `#C77D3D` | `--warning` | Avisos e situações que exigem atenção. |
| Vermelho coral | `#A8453B` | `--danger` | Erros e ações perigosas. |
| Marrom claro | `#8C5B3F` | `--accent` | Destaques pontuais. |

Os tokens semânticos complementares incluem `--text-heading`, `--text-body`, `--text-muted`, `--text-inverse`, `--text-link`, `--text-link-hover`, `--surface-page`, `--surface-card`, `--surface-sunken`, `--border-subtle`, `--border-default`, `--accent-primary`, `--accent-primary-hover`, `--accent-secondary` e `--focus-ring`.

### Tipografia

A configuração está em `src/styles/tokens/typography.css`.

| Token | Família/valor | Aplicação |
| --- | --- | --- |
| `--font-display` | Fraunces Variable | Títulos e chamadas de destaque. |
| `--font-body` | Work Sans | Texto e interface. |
| `--text-xs` a `--text-3xl` | `0.75rem` a `3rem` | Escala tipográfica responsiva. |
| `--leading-tight` | `1.2` | Títulos compactos. |
| `--leading-normal` | `1.5` | Texto padrão. |
| `--leading-relaxed` | `1.65` | Texto com leitura mais confortável. |
| `--weight-regular` a `--weight-bold` | `400` a `700` | Pesos de fonte. |

### Espaçamento e largura

Definidos em `src/styles/tokens/spacing.css`. A escala usa `--space-1` a `--space-20` (de `4px` a `80px`). Os limites de conteúdo são `--container-max: 1200px` e `--container-narrow: 600px`.

### Breakpoints

Definidos em `src/styles/tokens/breakpoint.css`:

| Token | Valor |
| --- | --- |
| `--breakpoint-tablet` | `768px` |
| `--breakpoint-desktop` | `1024px` |

### Bordas, sombras e animações

Definidos em `src/styles/tokens/effects.css`. Os raios arredondados são `16px`, `24px` e `32px`, com uma opção pill (`999px`). A escala de sombras vai de `--shadow-sm` a `--shadow-lg`. As transições usam `--duration-fast: 150ms`, `--duration-base: 200ms` e `--duration-slow: 300ms`, com curvas `--ease-standard` e `--ease-out`.

### Scrollbar e estilos globais

`src/styles/tokens/scrollbar.css` define a scrollbar fina, com cores derivadas dos tokens de superfície e texto. Os estilos globais aplicam `box-sizing: border-box`, cor e fonte do corpo, além das cores e pesos padrão dos links.

## Limitações e integração futura

Este repositório é um projeto didático. A persistência atual depende do `localStorage` do navegador, e atrasos nos serviços simulam operações assíncronas. A recuperação de senha não envia e-mail por servidor. Para uso multiusuário ou em produção, será necessário integrar uma API, persistência remota e autenticação apropriada.

