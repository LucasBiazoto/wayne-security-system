# 🦇 Wayne Security System

Sistema Full Stack de gerenciamento de segurança desenvolvido como projeto final de curso.

---

## 🚀 Sobre o Projeto

O **Wayne Security System** é uma aplicação completa que permite o controle de acesso, gestão de recursos e visualização de dados de segurança em um ambiente corporativo fictício (Indústrias Wayne).

O sistema foi desenvolvido utilizando tecnologias modernas de desenvolvimento web, com foco em segurança, organização e experiência do usuário.

---

## 🧠 Funcionalidades

### 🔐 Autenticação

* Login com JWT
* Senhas criptografadas com bcrypt
* Controle de acesso por token

### 🛡️ Controle de Acesso

* Rotas protegidas
* Verificação de autenticação
* Logout seguro

### 📦 Gestão de Recursos

* Cadastro de recursos
* Listagem de recursos
* Atualização em tempo real
* Associação com usuário

### 📊 Dashboard

* Visualização de recursos
* Interface moderna com tema neon
* Feedback visual (loading, mensagens)

---

## 🧰 Tecnologias Utilizadas

### Backend

* Node.js
* Express
* Prisma ORM
* SQLite
* JWT (jsonwebtoken)
* Bcrypt

### Frontend

* React (Vite)
* Axios
* React Router
* CSS customizado (tema neon)

---

## 📁 Estrutura do Projeto

```
projetoFinal/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── server.js
│   └── prisma/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── styles.css
│   │   ├── App.jsx
│   │   └── main.jsx
```

---

## ⚙️ Como Executar o Projeto

### 🔧 Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

Servidor:

```
http://localhost:3000
```

---

### 💻 Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicação:

```
http://localhost:5173
```

---

## 🔑 Credenciais de Teste

```
Email: admin@wayne.com
Senha: 123456
```

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido como trabalho final de curso com o objetivo de demonstrar conhecimentos em:

* Desenvolvimento Full Stack
* Integração Frontend + Backend
* Segurança de aplicações web
* Organização de código
* Criação de interfaces modernas

---

## 💡 Diferenciais

* Interface com tema neon (estilo cyberpunk)
* Sistema completo com autenticação real
* Estrutura organizada seguindo boas práticas
* Experiência visual moderna e interativa

---

## 📌 Considerações Finais

O projeto representa uma aplicação completa, simulando um sistema corporativo real, com foco em segurança e gestão de recursos.

---

## 👨‍💻 Autor

Desenvolvido por **Lucas Biazoto**

---

## 🦇 "It's not who I am underneath, but what I do that defines me." — Batman
