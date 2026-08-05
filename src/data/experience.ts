import type { ExperienceItem } from "../types/data";

export const experience: ExperienceItem[] = [
  {
    role: "Estagiário de Desenvolvimento de Software",
    company: "Loja Quatro Estações",
    period: "maio de 2026 — atual",
    location: "Brasília de Minas, MG",
    summary:
      "Desenvolvimento, validação e implantação do FotoVitrine, aplicativo Android voltado à otimização da produção de mídias comerciais para o varejo.",
    highlights: [
      "Desenvolvimento de fluxos de autenticação com Google Auth e controle de acesso via Supabase",
      "Implementação de Row Level Security (RLS) para proteção e segregação de dados",
      "Persistência local de configurações e dados utilizando AsyncStorage",
      "Criação de câmera personalizada com captura de fotos, vídeos e boomerangs",
    ],
    tech: ["Kotlin", "Android SDK", "Supabase", "Git", "GitHub"],
  },
  {
    role: "Auxiliar Fiscal",
    company: "Loja Quatro Estações",
    period: "fevereiro de 2023 — atual",
    location: "Brasília de Minas, MG",
    summary:
      "Atuação com visão de melhoria de processos, organização de dados e eficiência operacional no setor fiscal.",
    highlights: [
      "Lançamento e conferência de NF-e, controle de despesas e atualização de cadastros em sistema interno",
      "Suporte no envio de obrigações acessórias, como o Sintegra",
      "Desenvolvimento de calculadora interna para padronização de cálculos fiscais, reduzindo erros operacionais",
      "Criação de scripts e utilitários em Python/JavaScript para automação de tarefas repetitivas, reduzindo o tempo de execução em processos internos",
    ],
    tech: ["Python", "JavaScript", "NF-e", "Sintegra"],
  },
  {
    role: "Desenvolvedor Front-end Júnior",
    company: "Freelancer / Projetos Independentes",
    period: "fevereiro de 2022 — atual",
    location: "Brasília de Minas, MG",
    summary:
      "Desenvolvimento de aplicações web responsivas com foco em usabilidade, organização visual e experiência do usuário.",
    highlights: [
      "Desenvolvimento de aplicações web responsivas com HTML, CSS, JavaScript, React.js e TypeScript",
      "Consumo de APIs REST, tratamento de erros e manipulação de estados",
      "Estruturação de projetos com componentização, separação de responsabilidades e versionamento com Git/GitHub",
      "Deploy de aplicações em produção utilizando Vercel e Netlify",
    ],
    tech: ["React", "TypeScript", "JavaScript", "Git", "GitHub", "Vercel", "Netlify"],
  },
];