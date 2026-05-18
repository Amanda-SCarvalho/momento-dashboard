# Momento Dashboard

Sistema corporativo para gerenciamento empresarial desenvolvido com Next.js, TypeScript e MySQL.

---

## Tecnologias

- Next.js
- React
- TypeScript
- TailwindCSS
- MySQL
- Recharts

---

## Banco de Dados

Os scripts SQL estão na pasta:

```bash
/database
```

### Arquivos disponíveis

| Arquivo | Descrição |
|---|---|
| 0_base.sql | Estrutura das tabelas |
| 1_Views.sql | Views SQL |
| 2_SubQuery.sql | Sub Query |

---

## Configuração do MySQL

A conexão do banco está configurada em:

```bash
/lib/db.ts
```

Exemplo:

```ts
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  port:3307,
  password: "SUA_SENHA",
  database: "momento",
});

export default db;
```

---

## Como executar

### 1. Clone o projeto

```bash
git clone URL_DO_REPOSITORIO
```

---

### 2. Instale as dependências

```bash
npm install
```

---

### 3. Configure o banco MySQL

Crie o banco:

```sql
CREATE DATABASE momento;
```

Execute:

```sql
SOURCE database/setup.sql;
```

---

### 4. Configure a senha do MySQL

Edite:

```bash
/lib/db.ts
```

e altere:

```ts
password: "SUA_SENHA"
```

---

### 5. Rode o projeto

```bash
npm run dev
```

---

## Funcionalidades

- Dashboard administrativo
- Gestão de funcionários
- Gestão de departamentos
- Gestão de vendas
- Relatórios visuais
- Integração com MySQL
- API Routes
- Views SQL
- Gráficos interativos

---

## Screenshots

### Dashboard

<img src="./public/dashboard.png" />

### Funcionários

<img src="./public/funcionarios.png" />

### Vendas

<img src="./public/vendas.png" />

---

## Autor

Amanda S Carvalho