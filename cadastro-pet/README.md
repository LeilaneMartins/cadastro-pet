# Cadastro Pet

## Descrição

O Cadastro Pet é uma API REST desenvolvida para auxiliar pet shops no gerenciamento de informações dos animais atendidos.

O sistema permite cadastrar, consultar, atualizar e remover animais, além de controlar usuários através de autenticação JWT.

## Objetivo

Facilitar o acesso às informações dos animais pelos funcionários do pet shop, reduzindo erros durante procedimentos como banho e tosa, especialmente em animais com alergias ou necessidades especiais.

## Funcionalidades

### Animais

- Listar animais
- Buscar animal por ID
- Cadastrar animal
- Atualizar animal
- Excluir animal

### Usuários

- Cadastrar usuário
- Listar usuários
- Autenticar usuário

## Campos do Animal

| Campo          | Tipo   |
| -------------- | ------ |
| nome           | String |
| tutor          | String |
| dataNascimento | Date   |
| info           | String |
| cpf            | String |
| raca           | String |

## Campos do Usuário

| Campo       | Tipo   |
| ----------- | ------ |
| nome        | String |
| numRegistro | Number |
| senha       | String |
| permissao   | String |

## Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Instale as dependências:

```bash
npm install
```

Configure o arquivo .env:

```env
PORT=3000
mongoURI=mongodb://localhost:3000
JWT_SECRET=secret
```

## Executando

nodemon src/server.js

## Rotas

### Usuários

#### Login

```http
POST /api/users/auth
```

#### Listar Usuários

```http
GET /api/users
```

#### Cadastrar Usuário

```http
POST /api/users
```

### Animais

#### Listar

```http
GET /api/animais
```

#### Buscar

```http
GET /api/animais/:id
```

#### Cadastrar

```http
POST /api/animais
```

#### Atualizar

```http
PUT /api/animais/:id
```

#### Excluir

```http
DELETE /api/animais/:id
```

## Autenticação

As rotas protegidas utilizam JWT.

Exemplo:

```http
Authorization: Bearer TOKEN
```

## Autor

Leilane Teixeira Martins
