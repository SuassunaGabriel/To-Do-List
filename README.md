# 📝 To-Do List

Aplicação web de gerenciamento de tarefas com cadastro e login de usuários. Cada usuário enxerga apenas as próprias tarefas, protegidas por autenticação com **JWT**. O back-end é uma API REST em **Node.js + Express** com **MongoDB**, seguindo a arquitetura **MVC**, e o front-end é feito com **HTML, CSS e JavaScript puro**.

## ✨ Funcionalidades

- Cadastro de usuário com validação dos campos e senha criptografada (bcrypt)
- Login com geração de token JWT (validade de 1 dia)
- Criar, listar, editar e apagar tarefas
- Cada usuário acessa somente as suas tarefas
- Limite de 100 tarefas por usuário
- Rate limit nas rotas (proteção contra excesso de requisições e tentativas de login)
- Validação global contra caracteres maliciosos (`<` e `>`) e campos em branco
- Tratamento de erros centralizado com classes de erro personalizadas
- Tema claro/escuro automático nas telas de login e cadastro, conforme o horário
- Saudação personalizada com o nome do usuário

## 🛠️ Tecnologias

**Back-end**
- Node.js (ES Modules)
- Express 5
- MongoDB + Mongoose
- JSON Web Token (`jsonwebtoken`)
- bcrypt
- express-rate-limit
- CORS
- dotenv
- Nodemon (desenvolvimento)

**Front-end**
- HTML5
- CSS3
- JavaScript (ES6+) com `fetch` e módulos

**Qualidade de código**
- ESLint

## 📁 Estrutura do projeto

```
TO DO LIST
├── api/
│   ├── app.js                  # Configuração do Express, CORS, rotas e erros
│   └── server.js               # Inicialização do servidor
├── config/
│   └── dbConnect.js            # Conexão com o MongoDB
├── src/
│   ├── controllers/            # Regras de negócio (usuários e tarefas)
│   ├── erros/                  # Classes de erro personalizadas
│   ├── middlewares/            # Autenticação JWT, rate limit e tratamento de erros
│   ├── models/                 # Schemas do Mongoose (User, Tarefas) e validação global
│   └── routes/                 # Definição das rotas
├── public/                     # Front-end
│   ├── assets/                 # Ícones (editar e apagar)
│   ├── utils/                  # Funções auxiliares do front (CRUD, erros, saudação, tema)
│   ├── index.html              # Tela da lista de tarefas
│   ├── login.html              # Tela de login
│   ├── cadastro.html           # Tela de cadastro
│   └── *.css / *.js
├── eslint.config.js
└── package.json
```

## 🚀 Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- Um banco MongoDB (local ou no [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone o repositório

```bash
git clone https://github.com/SuassunaGabriel/To-Do-List.git
cd To-Do-List
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_CONNECT_STRING=sua_string_de_conexao_do_mongodb
SENHA_TOKEN=uma_chave_secreta_para_o_jwt
PORTA=3000
```

| Variável            | Descrição                                          |
| ------------------- | -------------------------------------------------- |
| `DB_CONNECT_STRING` | String de conexão do MongoDB                       |
| `SENHA_TOKEN`       | Chave secreta usada para assinar e validar o JWT   |
| `PORTA`             | Porta da API (o front-end espera a porta `3000`)   |

> ⚠️ Nunca suba o arquivo `.env` para o GitHub. Ele já está no `.gitignore`.

### 4. Inicie a API

```bash
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

### 5. Abra o front-end

A pasta `public/` contém as telas e deve ser aberta separadamente, por exemplo com a extensão **Live Server** do VS Code. Comece por `login.html` ou `cadastro.html`.

## 📡 Endpoints da API

### Usuários

| Método | Rota               | Descrição                      | Autenticação |
| ------ | ------------------ | ------------------------------ | ------------ |
| POST   | `/usuarios`        | Cadastra um novo usuário       | Não          |
| POST   | `/usuarios/login`  | Faz login e retorna o token    | Não          |

**Cadastro**
```json
{
  "nome": "Maria",
  "email": "maria@email.com",
  "senha": "12345678"
}
```

**Login**
```json
{
  "email": "maria@email.com",
  "senha": "12345678"
}
```

Resposta do login:
```json
{
  "message": "deu tudo certo",
  "nome": "Maria",
  "token": "eyJhbGciOi..."
}
```

### Tarefas

Todas as rotas de tarefas exigem o header `Authorization: Bearer <token>`.

| Método | Rota      | Descrição                     | Body                 |
| ------ | --------- | ----------------------------- | -------------------- |
| GET    | `/index`  | Lista as tarefas do usuário   | —                    |
| POST   | `/index`  | Cria uma nova tarefa          | `{ "nome": "..." }`  |
| PUT    | `/index`  | Atualiza o nome de uma tarefa | `{ "id": "...", "nome": "..." }` |
| DELETE | `/index`  | Remove uma tarefa             | `{ "nome": "..." }`  |

### Limites de requisição

| Rotas    | Limite                           |
| -------- | -------------------------------- |
| Usuários | 5 requisições a cada 30 minutos  |
| Tarefas  | 200 requisições a cada 15 minutos |

## 🔒 Segurança

- Senhas criptografadas com **bcrypt** (10 rounds), entre 8 e 72 caracteres
- Autenticação via **JWT** enviada no header `Authorization`
- **Rate limit** para reduzir força bruta e abuso da API
- Validação global dos campos de texto no Mongoose (bloqueia `<`, `>` e valores vazios)
- Mensagem genérica no login ("usuário ou senha incorreto") para não revelar se o e-mail existe

## 🧹 Lint

```bash
npx eslint .
```

Regras principais: indentação de 4 espaços, aspas duplas e ponto e vírgula obrigatório.

## 👨‍💻 Autor

**Gabriel Suassuna**

- LinkedIn: [Gabriel Suassuna](https://www.linkedin.com/in/gabriel-suassuna-pereira-7b05422ab)
- GitHub: [SuassunaGabriel](https://github.com/SuassunaGabriel)
