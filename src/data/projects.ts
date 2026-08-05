import type { Project } from "../types/data";

export const projects: Project[] = [
  {
    name: "FotoVitrine",
    description:
      "Aplicativo Android comercial voltado à otimização da produção de mídias comerciais para o varejo.",
    tech: ["Kotlin", "Android SDK", "Supabase", "Google Auth", "AsyncStorage"],
    status: "Em fase de testes — lançamento oficial em breve",
    badge: "Projeto privado",
    link: "https://www.linkedin.com/posts/matheusantunes-dev_fotovitrine-publicidadeparalojas-produtosnasredes-activity-7489848738564341760-_NuI",
    linkLabel: "Ver publicação",
  },
  {
    name: "Sejais Santo",
    description:
      "Aplicação web de liturgia diária católica com Evangelho do dia, leituras, santos do dia, orações e Bíblia Ave Maria completa com navegação e busca.",
    tech: ["React", "TypeScript", "FastAPI"],
    link: "https://sejais-santo.vercel.app/",
    status: "Projeto desenvolvido em parceria com Fred Joaquim",
  },
  {
    name: "PROCONSVATE",
    description:
      "Aplicação web educacional voltada à conscientização ambiental, com layout responsivo e interação dinâmica.",
    tech: ["HTML", "CSS", "React"],
    link: "https://proconsvate.vercel.app/",
  },
  {
    name: "Mail Sense AI",
    description:
      "Aplicação web que analisa e categoriza e-mails utilizando integração com API externa.",
    tech: ["React", "REST APIs"],
    link: "https://mail-sense-ai.vercel.app/",
  },
];

export const otherProjects: Project[] = [
  {
    name: "LinkWhatsApp",
    description:
      "Ferramenta que converte números de telefone em links rápidos do WhatsApp (wa.me), facilitando a abertura de conversas sem salvar o contato.",
    tech: ["React", "JavaScript", "CSS3"],
    link: "https://whatsapp-link-converter.vercel.app/",
  },
  {
    name: "Genius Reactor",
    description:
      "Recriação do clássico jogo Genius (Simon) em versão web: sequências de cores, sons e recorde de melhor pontuação salvos localmente.",
    tech: ["React", "JavaScript", "CSS3"],
    link: "https://genius-site-five.vercel.app/",
  },
  {
    name: "SkyPatrolFighter",
    description:
      "Jogo 2D de aviões caça com missões (plane war) desenvolvido em Python com Pygame, executado direto no prompt de comando.",
    tech: ["Python", "Pygame"],
    link: "https://github.com/Matheuscomputerbeat/SkyPatrolFighter",
  },
];