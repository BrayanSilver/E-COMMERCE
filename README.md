# TechShop — E-commerce Demo

Loja online completa com catálogo, carrinho, autenticação JWT, checkout simulado, controle de estoque e painel administrativo. Full-stack com **React, Next.js, NestJS** e persistência em JSON.

![Loja — catálogo com busca e filtros por categoria](fotosProjeto/1.png)

## Sobre o projeto

O **TechShop** demonstra um fluxo de e-commerce de ponta a ponta: navegação no catálogo, carrinho autenticado, pagamentos fake (PIX, cartão e boleto), baixa automática de estoque e área admin para CRUD de produtos e upload de imagens.

## Funcionalidades

- Catálogo com busca e filtro por categoria
- Carrinho de compras (usuário autenticado)
- Login, cadastro e perfil do cliente
- Checkout simulado (PIX, cartão, boleto)
- Controle de estoque após confirmação do pedido
- Painel admin — produtos, estoque, pedidos e upload de imagens
- Regra de negócio: cartão recusa pedidos acima de **R$ 5.000**

## Contas demo

| E-mail | Senha | Papel |
|--------|-------|-------|
| `admin@shop.com` | `admin123` | Admin |
| `user@shop.com` | `user123` | Cliente |

## Stack

| Camada | Tecnologias |
|--------|-------------|
| Frontend | React 19, Next.js 15, TypeScript, Tailwind CSS |
| Backend | Node.js, NestJS, Express, Passport JWT, Multer |
| Dados | JSON em `backend/data/` |
| Uploads | `backend/uploads/` |

## Como rodar

### 1. Backend (porta **3001**)

```bash
cd backend
npm install
npm run start:dev
```

### 2. Frontend (porta **3000**)

```bash
cd frontend
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## API principal

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/auth/login`, `/auth/register` | Autenticação |
| GET | `/auth/me` | Usuário logado |
| GET/POST/PATCH/DELETE | `/products` | CRUD de produtos (admin) |
| GET/POST/PATCH/DELETE | `/cart/*` | Carrinho (autenticado) |
| POST | `/orders/checkout` | Finalizar compra |
| GET | `/orders` | Histórico de pedidos |
| POST | `/upload/image` | Upload de imagem (admin) |

Arquivos estáticos em `/uploads/*`.

## Estrutura

```
E-commerce/
├── fotosProjeto/     # Capturas de tela
├── backend/          # API NestJS
├── frontend/         # App Next.js
└── README.md
```

## Galeria

### Loja (catálogo)
![Página da loja com hero, busca e grid de produtos](fotosProjeto/1.png)

### Catálogo e produtos
![Listagem e detalhes de produtos](fotosProjeto/2.png)

### Carrinho
![Carrinho de compras](fotosProjeto/3.png)

### Autenticação
![Login e cadastro](fotosProjeto/4.png)

### Checkout
![Fluxo de checkout simulado](fotosProjeto/5.png)

### Pedidos
![Histórico e confirmação de pedidos](fotosProjeto/6.png)

### Perfil
![Área do cliente](fotosProjeto/7.png)

### Painel admin
![Dashboard administrativo](fotosProjeto/8.png)

### Gestão de produtos
![CRUD e estoque no admin](fotosProjeto/9.png)

### Upload e pedidos (admin)
![Upload de imagens e gestão de pedidos](fotosProjeto/10.png)
