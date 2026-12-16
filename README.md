# Bella Tavola — Gestão de Restaurante

## Descrição do projeto

Aplicação web desenvolvida em React para a gestão de um restaurante italiano, permitindo a gestão do menu, a realização de pedidos pelos consumidores e o acompanhamento dos pedidos pela cozinha.

Projeto final do módulo de React — CESAE Digital.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- React Router
- Bootstrap
- HTML e CSS
- Node.js
- Express
- JSON
- Git e GitHub

## Perfis de utilizador

### Gestor

- Inserção de pratos no menu.
- Organização dos pratos por categoria.
- Consulta do menu atual.
- Acesso à gestão dos pedidos da cozinha.

### Consumidor

- Registo e autenticação.
- Consulta do menu.
- Seleção de pratos e respetivas quantidades.
- Criação de pedidos.
- Consulta do histórico de pedidos.
- Acompanhamento automático do estado dos pedidos.

### Cozinha

- Consulta dos pedidos e identificação dos clientes.
- Visualização dos pratos e respetivas quantidades.
- Atualização do estado dos pedidos.
- Contadores de pedidos por estado.

## Funcionalidades adicionais

- Histórico individual de pedidos.
- Indicador visual do progresso dos pedidos.
- Atualização automática através de polling a cada cinco segundos.
- Gestão das quantidades dos pratos.
- Validação de pratos duplicados, independentemente da categoria.
- Validação das transições de estado dos pedidos.
- Persistência do login através de localStorage.
- Identidade visual personalizada.
- Página personalizada de erro 404 para rotas inexistentes.
- Apresentação de elementos de navegação de acordo com o estado de autenticação e o perfil do utilizador.

## Conceitos React aplicados

- Componentes reutilizáveis.
- Passagem de dados e funções através de props.
- Gestão de estado com `useState`.
- Gestão de efeitos com `useEffect`.
- Partilha de dados através de Context API e `useContext`.
- Criação de um hook personalizado: `useAuth`.
- Navegação com React Router, `Link` e `useNavigate`.
- Layout master através do componente `FrontOffice` e utilização de `Outlet`.
- Rotas protegidas por autenticação e perfil de utilizador.
- Rota de fallback para caminhos inexistentes.
- Renderização condicional de elementos de acordo com a autenticação e o perfil do utilizador.
- Formulários e validação de dados.
- Manipulação de arrays através de `map`, `find`, `filter` e `reduce`.
- Comunicação com a API através de `fetch`.
- Métodos HTTP GET, POST e PUT.
- Atualização periódica de dados com `setInterval` e limpeza com `clearInterval`.

## Estrutura do projeto

```text
restaurant-react/
├── backend/
│   ├── data/
│   │   ├── users.json
│   │   ├── menu.json
│   │   └── orders.json
│   ├── app.js
│   ├── package.json
│   └── package-lock.json
├── public/
│   ├── images/
│   └── bt.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── FrontOffice.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── MenuCategory.jsx
│   │   ├── MenuItem.jsx
│   │   ├── OrderCard.jsx
│   │   ├── OrderCounter.jsx
│   │   └── OrderProgress.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   └── SignUp.jsx
│   │   ├── Homepage.jsx
│   │   ├── GestorPage.jsx
│   │   ├── ConsumidorPage.jsx
│   │   ├── CozinhaPage.jsx
│   │   ├── MeusPedidosPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Instalação e execução

É necessário ter o Node.js e o npm instalados.

### 1. Frontend

Na raiz do projeto, executar:

```bash
npm install
npm run dev
```

### 2. Backend

Num segundo terminal, executar:

```bash
cd backend
npm install
node app.js
```

### 3. Aceder à aplicação

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

Os dois servidores devem permanecer em execução durante a utilização da aplicação.

## Contas de teste

| Perfil | Email | Password |
|---|---|---|
| Gestor | gestor@bellatavola.pt | 12345678 |
| Cozinha | cozinha@bellatavola.pt | 12345678 |

Para testar o perfil de consumidor, é possível criar uma conta através do formulário de registo.

As credenciais apresentadas destinam-se exclusivamente a testes.

## Rotas da aplicação

| Rota | Acesso |
|---|---|
| `/` | Público |
| `/login` | Público |
| `/signup` | Público |
| `/gestor` | Gestor |
| `/consumidor` | Consumidor |
| `/cozinha` | Gestor e Cozinha |
| `/meus-pedidos` | Consumidor |
| `*` | Página de erro 404 |

## Autenticação e controlo de acesso

- Registo de novos utilizadores com o perfil de consumidor.
- Verificação das credenciais através da API.
- Gestão centralizada do estado de autenticação através de `AuthContext`.
- Hook personalizado `useAuth` para acesso ao contexto.
- Persistência do estado de autenticação através de `localStorage`.
- Funcionalidade de logout.
- Proteção de rotas através do componente `ProtectedRoute`.
- Controlo de acesso às páginas de acordo com o perfil do utilizador.
- Renderização condicional dos elementos de navegação.

## Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/signup` | Registar utilizador |
| POST | `/login` | Autenticar utilizador |
| GET | `/menu` | Consultar menu |
| POST | `/menu` | Inserir prato |
| GET | `/orders` | Consultar pedidos |
| POST | `/orders` | Criar pedido |
| GET | `/orders/user/:userId` | Consultar pedidos de um utilizador |
| PUT | `/orders/:id` | Atualizar estado do pedido |

## Estados dos pedidos

Os pedidos seguem a seguinte sequência:

```text
Pendente → Em confecção → Entregue
```

O backend valida as transições de estado, impedindo que sejam ignoradas etapas ou que um pedido regresse a um estado anterior.

## Validação dos dados

### Registo de utilizadores

- Preenchimento obrigatório dos campos.
- Nome com pelo menos três caracteres.
- Validação do formato do email.
- Verificação de emails duplicados.
- Password com pelo menos oito caracteres.

### Gestão do menu

- Preenchimento obrigatório dos campos.
- Nome do prato com pelo menos três caracteres.
- Validação das categorias.
- Verificação de pratos duplicados.
- Comparação de nomes independentemente de maiúsculas e minúsculas.

### Gestão dos pedidos

- Verificação da existência do utilizador indicado.
- Verificação do perfil de consumidor.
- Validação da existência dos pratos no menu.
- Validação de quantidades inteiras e positivas.
- Agrupamento de pratos iguais.
- Bloqueio de pedidos vazios.
- Validação das transições de estado.

## Identidade visual

A aplicação apresenta uma identidade visual inspirada na gastronomia italiana, utilizando uma paleta de cores personalizada.

| Cor | Código hexadecimal |
|---|---|
| Verde | `#253D32` |
| Dourado | `#B99B60` |
| Creme | `#F4EFE5` |
| Castanho | `#42352D` |

O layout foi desenvolvido com Bootstrap e CSS personalizado, incluindo um favicon próprio com as iniciais BT.

## Limitações

A aplicação foi desenvolvida para fins académicos, apresentando algumas simplificações:

- Armazenamento de dados em ficheiros JSON em vez de uma base de dados.
- Passwords armazenadas sem hashing.
- Proteção de rotas realizada no frontend.
- Ausência de um mecanismo completo de autenticação e autorização no backend.
- Atualização periódica dos pedidos através de polling, em vez de comunicação em tempo real.

A aplicação não se destina a ambientes de produção nem à utilização de dados pessoais reais.

## Autora

**Roberta Tramontina**

CESAE Digital — Software Developer

Projeto final do módulo de React

2026/2027