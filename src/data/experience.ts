import type { ExperienceItem } from "../types/data";

export const experience: ExperienceItem[] = [
  {
    role: "Desenvolvedor de Software Júnior",
    company: "Projetos Independentes (FotoVitrine)",
    period: "maio de 2026 — atual",
    location: "Brasília de Minas, MG",
    summary:
      "Desenvolvimento de software mobile e backend focado na aplicação FotoVitrine, aplicativo Android nativo voltado à otimização da produção de mídias comerciais para o varejo.",
    highlights: [
      "Desenvolvimento de software mobile e backend focado na aplicação FotoVitrine (Android nativo com Kotlin)",
      "Integração e gestão de backend usando Supabase (PostgreSQL), implementando políticas de segurança Row Level Security (RLS) e Google Auth",
      "Manipulação e otimização de Câmera Nativa Android para captura e gerenciamento de mídias em alta performance",
      "Fluxo de desenvolvimento baseado em Agentic Workflow (IA para auditoria e arquitetura) e Clean Code",
    ],
    tech: ["Kotlin", "Android SDK", "Supabase", "PostgreSQL", "Git", "Agentic Workflow"],
  },
  {
    role: "Desenvolvedor Frontend Web",
    company: "Projetos Independentes",
    period: "fevereiro de 2022 — maio de 2026",
    location: "Brasília de Minas, MG",
    summary:
      "Desenvolvimento de aplicações web responsivas com foco em componentização, boas práticas e experiências de usuário claras.",
    highlights: [
      "Desenvolvimento de aplicações web responsivas utilizando React.js, JavaScript (ES6+) e TypeScript",
      "Arquitetura baseada em componentização, reutilização de código e separação clara de responsabilidades",
      "Consumo de APIs RESTful com tratamento de erros, manipulação de estado e integração com backend",
      "Versionamento com Git/GitHub e deploy contínuo (Vercel/Netlify)",
    ],
    tech: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind", "REST API"],
  },
  {
    role: "Auxiliar Fiscal / Desenvolvedor de Automações",
    company: "Loja Quatro Estações",
    period: "fevereiro de 2023 — maio de 2026",
    location: "Brasília de Minas, MG",
    summary:
      "Desenvolvimento de automações para rotinas fiscais com foco em eficiência operacional, aplicando tecnologia para resolver gargalos de negócio.",
    highlights: [
      "Desenvolvimento de scripts em Python para automação de rotinas fiscais repetitivas, reduzindo em 60% o tempo de execução",
      "Criação de calculadora interna personalizada para padronização de cálculos, reduzindo erros operacionais em 50%",
      "Conferência de NF-e, controle de despesas e suporte na transmissão de obrigações acessórias (Sintegra)",
      "Atuação com foco em eficiência operacional, aplicando tecnologia para resolver gargalos de negócio",
    ],
    tech: ["Python", "Lógica de Negócio", "Automação", "Análise de Dados"],
  },
];