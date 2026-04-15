# Immersive Portfolio (Full Stack)

Premium portfolio rebuilt from scratch with a product-grade UX:

- React + Vite + Tailwind + Framer Motion + GSAP + R3F/Drei
- Node.js + Express + MongoDB + JWT + Nodemailer
- i18n (English + Spanish)
- Scroll storytelling, 3D hero layer, projects/case studies, analytics preview, chatbot UI, and contact pipeline

## Structure

- `client/` front-end application
- `server/` API and integrations

## Quick Start

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

## Required server env

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `ADMIN_EMAIL`
