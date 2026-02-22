# FastAPI Calculadora — Frontend (React + TypeScript)
# Desenvolvido por Wellington Teles - wellingtonteles@gmail.com

Este é o frontend da aplicação **FastAPI Calculadora**, desenvolvido com **React + TypeScript + Vite**, seguindo uma arquitetura modular e escalável.  
O objetivo é fornecer uma interface simples, moderna e organizada para consumir a API desenvolvida em FastAPI.

---

## 🚀 Tecnologias utilizadas

- **React 18+**
- **TypeScript**
- **Vite**
- **Axios**
- **React Compiler**
- **CSS Modules / Global CSS**

---

## 🧱 Arquitetura do projeto

O frontend segue uma estrutura clara e escalável:


src/
│
├── api/                      # Comunicação com o backend FastAPI
│   └── calculadoraApi.ts
│
├── components/               # Componentes reutilizáveis da interface
│   ├── CalculatorForm.tsx
│   └── ResultBox.tsx
│
├── hooks/                    # Lógica reutilizável (custom hooks)
│   └── useCalculator.ts
│
├── pages/                    # Páginas da aplicação
│   └── Home.tsx
│
├── styles/                   # Estilos globais e específicos
│   ├── App.css
│   └── index.css
│
├── assets/                   # Imagens e arquivos estáticos
│
├── App.tsx                   # Componente raiz da aplicação
└── main.tsx                  # Ponto de entrada do React

---

## ▶️ Como executar o projeto localmente

### 1. Instalar dependências

```bash
npm install


2. Rodar o servidor de desenvolvimento
npm run dev


Acesse:
http://localhost:5173



🔗 Conexão com o backend
O frontend se comunica com o backend FastAPI através do arquivo:
src/api/calculadoraApi.ts


A URL base configurada é:
baseURL: "http://127.0.0.1:8000"


Certifique-se de que o backend esteja rodando antes de usar o frontend.

🧪 Estrutura da calculadora
A interface permite realizar operações:
- Soma
- Subtração
- Multiplicação
- Divisão
Os valores são enviados ao backend, que retorna o resultado.

📦 Scripts disponíveis
| Comando          | Descrição                            |
|------------------|--------------------------------------|
| `npm run dev`    | Inicia o servidor de desenvolvimento |
| `npm run build`  | Gera a versão de produção            |
| `npm run preview`| Visualiza localmente o build gerado  |


📄 Licença
Este projeto está sob a licença MIT.
Sinta-se à vontade para usar, estudar e contribuir.

---

# 🇺🇸 **README — en_US**

```markdown
# FastAPI Calculator — Frontend (React + TypeScript)

This is the frontend for the **FastAPI Calculator** application, built with **React + TypeScript + Vite**, following a clean and scalable architecture.  
The goal is to provide a simple and modern interface to consume the FastAPI backend.

---

## 🚀 Technologies

- **React 18+**
- **TypeScript**
- **Vite**
- **Axios**
- **React Compiler**
- **CSS Modules / Global CSS**

---

## 🧱 Project architecture

The project follows a modular and maintainable structure:


src/
│
├── api/                      # Comunicação com o backend FastAPI
│   └── calculadoraApi.ts
│
├── components/               # Componentes reutilizáveis da interface
│   ├── CalculatorForm.tsx
│   └── ResultBox.tsx
│
├── hooks/                    # Lógica reutilizável (custom hooks)
│   └── useCalculator.ts
│
├── pages/                    # Páginas da aplicação
│   └── Home.tsx
│
├── styles/                   # Estilos globais e específicos
│   ├── App.css
│   └── index.css
│
├── assets/                   # Imagens e arquivos estáticos
│
├── App.tsx                   # Componente raiz da aplicação
└── main.tsx                  # Ponto de entrada do React
---

## ▶️ Running locally

### 1. Install dependencies

```bash
npm install


2. Start development server
npm run dev


Open:
http://localhost:5173



🔗 Backend connection
The frontend communicates with the FastAPI backend through:
src/api/calculadoraApi.ts


Base URL:
baseURL: "http://127.0.0.1:8000"


Make sure the backend is running before using the frontend.

🧪 Calculator features
The interface supports:
- Addition
- Subtraction
- Multiplication
- Division
Values are sent to the backend, which returns the result.

📦 Available scripts
| Comando          | Descrição                            |
|------------------|--------------------------------------|
| `npm run dev`    | Inicia o servidor de desenvolvimento |
| `npm run build`  | Gera a versão de produção            |
| `npm run preview`| Visualiza localmente o build gerado  | 



📄 License
This project is licensed under the MIT License.
Feel free to use, study, and contribute.
