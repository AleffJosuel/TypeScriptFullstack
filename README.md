# TypeScriptFullstack

> 🚧 **Projeto em construção** — este é um projeto de estudos, ainda em desenvolvimento. Novas rotas, validações e a camada de front-end serão adicionadas aos poucos.

Uma API simples construída com [Express](https://expressjs.com/), feita para praticar a criação de um servidor Node.js do zero: rotas, middlewares e o servimento de arquivos estáticos.

## Como foi feito

- O servidor é criado com `express()` em [`index.js`](./index.js).
- `express.static` serve os arquivos da pasta [`public/`](./public) (HTML, CSS e JS puro), que consomem a API pelo navegador.
- A rota `GET /health` existe como um endpoint simples de verificação (health check), útil para confirmar que o servidor está no ar.
- O projeto ainda não usa banco de dados nem TypeScript — a ideia é evoluir aos poucos, adicionando tipagem e persistência de dados conforme o aprendizado avança.

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado

## Instalação

```bash
npm install
```

## Executando

```bash
npm start
```

O servidor sobe em `http://localhost:3000`.

## Endpoints

### `GET /health`

Verifica se a API está no ar.

**Resposta:**

```json
{ "status": "ok" }
```
