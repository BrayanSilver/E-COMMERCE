<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:06B6D4,100:0F172A&height=180&section=header&text=TechShop&fontSize=36&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Brayan%20R.%20Silveira&descAlignY=55&descSize=16" width="100%"/>

### E-commerce · JWT · Cart · Admin

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

<br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-10b981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://brayansilver.github.io)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/BrayanSilver)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/brayan-r-silveira-b80636150/)
[![Email](https://img.shields.io/badge/Email-000000?style=for-the-badge&logo=gmail&logoColor=white)](mailto:brayansilver.teen@gmail.com)
![Last Commit](https://img.shields.io/github/last-commit/BrayanSilver/E-COMMERCE?style=for-the-badge&color=06B6D4&labelColor=000000)
![Stars](https://img.shields.io/github/stars/BrayanSilver/E-COMMERCE?style=for-the-badge&color=06B6D4&labelColor=000000)
![Top Language](https://img.shields.io/github/languages/top/BrayanSilver/E-COMMERCE?style=for-the-badge&labelColor=000000)

</div>

---

## 📌 Sobre

Loja online completa: catálogo, carrinho, autenticação JWT, checkout simulado, estoque e painel admin. Persistência em JSON + uploads.

## 📊 Status cards

<div align="center">
  <img src="https://github-readme-stats.vercel.app/api/pin/?username=BrayanSilver&repo=E-COMMERCE&theme=tokyonight&hide_border=true" height="140" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=BrayanSilver&layout=compact&theme=tokyonight&hide_border=true&repos=E-COMMERCE" height="140" />
</div>

## 🎬 Demo animada

<div align="center">

![Demo TechShop](fotosProjeto/demo.gif)

</div>

> Slideshow gerado a partir das capturas em `fotosProjeto/`. Para um GIF de tela real (5–8s), grave com ScreenToGif / Gifski e substitua este arquivo.


## 🔄 Arquitetura / fluxo

```mermaid
flowchart LR
  Client([Cliente]) --> FE[Next.js :3000]
  FE --> API[NestJS :3001]
  API --> Auth[JWT Auth]
  API --> Shop[Products / Cart / Orders]
  API --> Admin[Admin + Upload]
  Shop --> JSON[(JSON + uploads)]
```

## ✨ Funcionalidades

Catálogo com filtros · Carrinho autenticado · Checkout PIX/cartão/boleto · Estoque · Painel admin


## ▶️ Como rodar

```bash
cd backend && npm install && npm run start:dev   # :3001
cd frontend && npm install && npm run dev        # :3000
```

| E-mail | Senha | Papel |
|--------|-------|-------|
| `admin@shop.com` | `admin123` | Admin |
| `user@shop.com` | `user123` | Cliente |


## 🖼️ Galeria

### Tela 1
![Tela 1](fotosProjeto/1.png)

### Tela 2
![Tela 2](fotosProjeto/2.png)

### Tela 3
![Tela 3](fotosProjeto/3.png)

### Tela 4
![Tela 4](fotosProjeto/4.png)

### Tela 5
![Tela 5](fotosProjeto/5.png)

### Tela 6
![Tela 6](fotosProjeto/6.png)

### Tela 7
![Tela 7](fotosProjeto/7.png)

### Tela 8
![Tela 8](fotosProjeto/8.png)

### Tela 9
![Tela 9](fotosProjeto/9.png)

### Tela 10
![Tela 10](fotosProjeto/10.png)


---

<div align="center">

**Brayan R. Silveira** · Full Stack Developer

[Portfolio](https://brayansilver.github.io) · [GitHub](https://github.com/BrayanSilver) · [LinkedIn](https://www.linkedin.com/in/brayan-r-silveira-b80636150/)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,100:06B6D4&height=100&section=footer" width="100%"/>

</div>
