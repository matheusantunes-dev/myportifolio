# Portfólio Profissional — Matheus Antunes Reis

Portfólio pessoal em **React 19 + TypeScript + Vite**, construído a partir do perfil profissional extraído do LinkedIn (Profile.pdf).

## Requisitos

- Node.js **20.19+** ou **22.12+** (Vite 8)

## Como executar

```bash
npm install
npm run dev
```

Acesse: `http://localhost:5173`

## Scripts

| Comando            | Descrição                          |
| ------------------ | ---------------------------------- |
| `npm run dev`      | Servidor de desenvolvimento (HMR)  |
| `npm run build`    | Typecheck (`tsc -b`) + build Vite  |
| `npm run preview`  | Preview do build de produção       |

## Estrutura

```
├── public/              # favicon + currículo (Profile.pdf)
├── src/
│   ├── components/      # Navbar, Hero, About, Experience, Projects, Skills, Education, Contact, Footer
│   ├── data/            # Conteúdo do currículo (tipado e centralizado)
│   ├── hooks/           # useReveal (animações on-scroll)
│   ├── types/           # Interfaces e declarações de módulos
│   ├── App.tsx          # Composição das seções
│   ├── main.tsx         # Bootstrap React
│   └── styles.css       # Design tokens + estilos
└── index.html           # SEO (OG, JSON-LD)
```

## Deploy

Projeto compatível com Vercel e Netlify: comando `npm run build`, diretório `dist/`.

Site: https://portifolio-matheus-antunes.vercel.app/
