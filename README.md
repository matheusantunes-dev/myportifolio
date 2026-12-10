# Matheus Antunes Reis — Portfólio

Portfólio pessoal de um **Desenvolvedor de Software Júnior**, estudante de Sistemas de Informação, com foco em desenvolvimento web, back-end e mobile.

🔗 **Acesse:** [portifolio-matheus-antunes.vercel.app](https://portifolio-matheus-antunes.vercel.app/)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

## O que você encontra no site

- **Sobre** — quem sou e o que busco
- **Experiência** — trajetória profissional
- **Projetos** — trabalhos em destaque, como o [Sejais Santo](https://sejais-santo.vercel.app), e uma galeria com outros projetos
- **Tecnologias** — linguagens e ferramentas que uso
- **Formação** — educação e cursos
- **Contato** — LinkedIn, GitHub e e-mail

## Destaques técnicos

- **React 19 + TypeScript** com componentes pequenos, um por seção
- **Conteúdo separado do código**: textos, projetos e experiências ficam em `src/data/`, tipados, e podem ser atualizados sem mexer nos componentes
- **Sem bibliotecas de UI**: CSS próprio, organizado por seção
- **Responsivo**, com menu mobile
- **Acessibilidade**: navegação semântica, atributos ARIA e respeito a `prefers-reduced-motion`
- **SEO**: metatags Open Graph e dados estruturados (JSON-LD)
- **Animações ao rolar a página** com um hook próprio (`useReveal`)
- **Hospedado na Vercel**

## Estrutura

```
src/
├── components/   # Uma seção do site por componente
├── data/         # Conteúdo do portfólio (tipado)
├── hooks/        # useReveal (animações ao rolar)
├── styles/       # CSS por seção
├── types/        # Tipos TypeScript
└── App.tsx       # Monta as seções
```

<details>
<summary><strong>Rodar localmente</strong></summary>

Requer Node.js **20.19+** ou **22.12+**.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # checagem de tipos + build de produção (dist/)
npm run preview   # testa o build localmente
```

</details>

## Licença

[MIT](LICENSE) © Matheus Antunes Reis
