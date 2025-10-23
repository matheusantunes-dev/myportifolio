/* Accessible Tabs + i18n toggle PT/EN — auto */
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

const i18n = {
  pt: {
    role: "Auxiliar Fiscal Contábil • Programador Front-End/ Full Stack",
    heroTitle: "Matheus Antunes Reis",
    heroLead: "Desenvolvedor focado em soluções simples, seguras e eficientes. UX/UI, responsividade e código limpo.",
    ctaProjects: "Ver Projetos",
    ctaCV: "Baixar CV",
    tabAbout: "Sobre",
    tabProjects: "Projetos",
    tabExperience: "Experiência",
    tabContact: "Contato",
    aboutBody: "Trabalho com desenvolvimento web, automações e produtos que resolvem problemas reais. Trago uma visão prática de quem vive Contabilidade e Tecnologia.",
    aboutBadges: ["HTML","CSS","JavaScript","UX/UI","Acessibilidade","SEO","Git/GitHub"],
    projHeader: "Projetos em destaque",
    proj1Title: "PDBP — Programa de Bloqueio de Conteúdo Adulto",
    proj1Desc: "App em desenvolvimento para bloquear conteúdo adulto no dispositivo. Foco em segurança e controle parental.",
    proj2Title: "WhatsZ Link Converter",
    proj2Desc: "Converte números em links diretos para abrir conversa no WhatsApp.",
    proj3Title: "Genius — Jogo de Memória",
    proj3Desc: "Implementação do clássico jogo Genius. Lógica simples e responsiva.",
    linkCode: "Código",
    linkDemo: "Demo",
    expHeader: "Perfil e detalhes",
    expList: [
      ["Formação","Autodidata em desenvolvimento, com atuação em fiscal/contábil"],
      ["Habilidades-chave","Front-end, automações, integrações, UX/UI, testes"],
      ["Valores","Segurança, privacidade, simplicidade e performance"],
    ],
    contactHeader: "Contato",
    contactLead: "Aberto a projetos e parcerias.",
    contactBtnEmail: "Enviar mensagem",
    contactBtnGithub: "GitHub",
    contactBtnLinkedin: "LinkedIn",
    footer: "© " + new Date().getFullYear() + " Matheus Antunes. Todos os direitos reservados.",
    langBtn: "EN",
    ariaLang: "Mudar idioma",
  },
  en: {
    role: "Accounting Assistant • Front-End/ Full Stack Developer",
    heroTitle: "Matheus Reis",
    heroLead: "Developer focused on simple, secure, and efficient solutions. UX/UI, responsive design, and clean code.",
    ctaProjects: "View Projects",
    ctaCV: "Download CV",
    tabAbout: "About",
    tabProjects: "Projects",
    tabExperience: "Experience",
    tabContact: "Contact",
    aboutBody: "I build web apps, automations, and products that solve real problems. I bring a practical view from both Accounting and Technology.",
    aboutBadges: ["HTML","CSS","JavaScript","UX/UI","Accessibility","SEO","Git/GitHub"],
    projHeader: "Featured projects",
    proj1Title: "PDBP — Adult Content Blocker",
    proj1Desc: "Work-in-progress app to block adult content on devices. Focus on safety and parental control.",
    proj2Title: "WhatsZ Link Converter",
    proj2Desc: "Convert phone numbers into direct WhatsApp chat links.",
    proj3Title: "Genius — Memory Game",
    proj3Desc: "Classic Simon-like memory game. Simple and responsive.",
    linkCode: "Code",
    linkDemo: "Live demo",
    expHeader: "Profile and details",
    expList: [
      ["Education","Self-taught developer with accounting experience"],
      ["Key skills","Front-end, automation, integrations, UX/UI, testing"],
      ["Values","Security, privacy, simplicity, performance"],
    ],
    contactHeader: "Contact",
    contactLead: "Open to projects and collaborations.",
    contactBtnEmail: "Send message",
    contactBtnGithub: "GitHub",
    contactBtnLinkedin: "LinkedIn",
    footer: "© " + new Date().getFullYear() + " Matheus Antunes. All rights reserved.",
    langBtn: "PT",
    ariaLang: "Change language",
  }
};

const state = {
  lang: localStorage.getItem("lang")
        || (navigator.language && navigator.language.startsWith("pt") ? "pt" : "en")
};

function renderBadges(list){
  const c = $("#about-badges");
  if (!c) return;
  c.innerHTML = "";
  list.forEach(txt => {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = txt;
    c.appendChild(b);
  });
}

function applyLang() {
  const t = i18n[state.lang];
  document.documentElement.lang = state.lang;

  $("#role").textContent = t.role;
  $("#hero-title").textContent = t.heroTitle;
  $("#hero-lead").textContent = t.heroLead;

  $("#cta-cv").textContent = t.ctaCV;

  $("#tab-about").textContent = t.tabAbout;
  $("#tab-projects").textContent = t.tabProjects;
  $("#tab-experience").textContent = t.tabExperience;
  $("#tab-contact").textContent = t.tabContact;

  $("#projects-header").textContent = t.projHeader;
  $("#proj1 .title").textContent = t.proj1Title;
  $("#proj1 .desc").textContent = t.proj1Desc;
  $("#proj2 .title").textContent = t.proj2Title;
  $("#proj2 .desc").textContent = t.proj2Desc;
  $("#proj3 .title").textContent = t.proj3Title;
  $("#proj3 .desc").textContent = t.proj3Desc;

  $$(".link-code").forEach(a => a.textContent = t.linkCode);
  $$(".link-demo").forEach(a => a.textContent = t.linkDemo);

  $("#exp-header").textContent = t.expHeader;

  const expList = $("#exp-list");
  expList.innerHTML = "";
  t.expList.forEach(([k,v]) => {
    const row = document.createElement("div");
    row.className = "kv";
    row.innerHTML = `<div class="k">${k}</div><div class="v">${v}</div>`;
    expList.appendChild(row);
  });

  $("#about-body").textContent = t.aboutBody;
  renderBadges(t.aboutBadges);

  $("#contact-header").textContent = t.contactHeader;
  $("#contact-lead").textContent = t.contactLead;
  $("#btn-email").textContent = t.contactBtnEmail;
  $("#btn-github").textContent = t.contactBtnGithub;
  $("#btn-linkedin").textContent = t.contactBtnLinkedin;

  const langBtn = $("#lang-btn");
  langBtn.textContent = t.langBtn;
  langBtn.setAttribute("aria-label", t.ariaLang);

  $("#footer").textContent = t.footer;
}

function toggleLang() {
  state.lang = state.lang === "pt" ? "en" : "pt";
  localStorage.setItem("lang", state.lang);
  applyLang();
}

function setupTabs(){
  const tabs = $$(".tab");
  const panels = $$(".tabpanel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("aria-controls");
      tabs.forEach(t => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      panels.forEach(p => p.classList.remove("active"));
      $("#"+id).classList.add("active");
    });
  });
  $("#tab-about").click();
}

document.addEventListener("DOMContentLoaded", () => {
  $("#lang-btn").addEventListener("click", toggleLang);
  setupTabs();
  applyLang();
});
