# DevStock PRO 🚀 (Fullstack ERP)

Sistema Fullstack estilo ERP para controle de **produtos/estoque**, com **login JWT**, cadastro/listagem/edição/exclusão de produtos.

Projeto criado com foco em portfólio para vaga **Dev Júnior**.

---

## ✅ Funcionalidades

### 🔐 Autenticação
- Login com e-mail e senha
- Token JWT salvo no LocalStorage
- Proteção de rotas no backend com middleware

### 📦 Produtos / Estoque
- Listar produtos
- Criar produto
- Editar produto
- Excluir produto
- Campos: SKU, Nome, Preço, Estoque

---

## 🧱 Tecnologias

### Frontend
- React (Vite)
- Axios

### Backend
- Node.js
- Express
- JWT
- Bcrypt
- MySQL2

### Banco
- MySQL (MySQL Workbench)

---

## ▶️ Como rodar o projeto

### 1) Banco de dados
- Inicie o MySQL Server
- Rode o script SQL da pasta `database/`

### 2) Backend
```bash
cd backend
npm install
npm run dev
