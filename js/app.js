/* i18n PT/EN — traduz TUDO que aparece no HTML, sem digitar nada */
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
    docTitle: "Matheus Antunes — Portfólio",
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
    docTitle: "Matheus Antunes — Portfolio",
  }
};

const state = {
  lang:
    localStorage.getItem("lang") ||
    (navigator.language && navigator.language.startsWith("pt") ? "pt" : "en")
};

/* --- constrói dicionário a partir do i18n (pares PT<->EN) --- */
const maps = (() => {
  const pairs = [];
  const collect = (a, b) => {
    if (typeof a === "string" && typeof b === "string") {
      pairs.push([a, b]);
      return;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      const len = Math.min(a.length, b.length);
      for (let i = 0; i < len; i++) collect(a[i], b[i]);
      return;
    }
    if (a && b && typeof a === "object" && typeof b === "object") {
      for (const k of Object.keys(a)) if (k in b) collect(a[k], b[k]);
    }
  };
  collect(i18n.pt, i18n.en);

  // elimina duplicados mantendo o maior primeiro
  const uniq = (arr) => {
    const set = new Set();
    const out = [];
    arr.sort((x, y) => y[0].length - x[0].length).forEach(([from, to]) => {
      const k = from + "→" + to;
      if (!set.has(k)) {
        set.add(k);
        out.push([from, to]);
      }
    });
    return out;
  };

  const cleanPairs = uniq(pairs);
  const mapPTtoEN = new Map(cleanPairs);
  const mapENtoPT = new Map(cleanPairs.map(([pt, en]) => [en, pt]));
  const fromPT = Array.from(mapPTtoEN.keys()).sort((a, b) => b.length - a.length);
  const fromEN = Array.from(mapENtoPT.keys()).sort((a, b) => b.length - a.length);
  return { mapPTtoEN, mapENtoPT, fromPT, fromEN };
})();

const safely = (fn) => { try { fn(); } catch (_) {} };

/* substitui texto usando o dicionário em TODAS as ocorrências */
function replaceUsingMap(text, toLang) {
  if (!text) return text;
  const { mapPTtoEN, mapENtoPT, fromPT, fromEN } = maps;
  const list = toLang === "en" ? fromPT : fromEN;
  const map  = toLang === "en" ? mapPTtoEN : mapENtoPT;
  let out = text;
  for (const from of list) {
    const to = map.get(from);
    if (!to || from === to) continue;
    out = out.split(from).join(to);
  }
  return out;
}

/* traduz todos os nós de texto visíveis no DOM */
function translateTextNodes(toLang) {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((n) => {
    const newVal = replaceUsingMap(n.nodeValue, toLang);
    if (newVal !== n.nodeValue) n.nodeValue = newVal;
  });
}

/* traduz atributos comuns que aparecem na UI */
function translateAttributes(toLang) {
  const attrs = ["aria-label", "title", "alt", "placeholder"];
  $$("*").forEach((el) => {
    attrs.forEach((a) => {
      const val = el.getAttribute(a);
      if (!val) return;
      const newVal = replaceUsingMap(val, toLang);
      if (newVal !== val) el.setAttribute(a, newVal);
    });
  });
  document.title = replaceUsingMap(document.title, toLang);
}

/* render controlado pelo i18n para IDs conhecidos, depois varre o resto */
function applyLang() {
  const t = i18n[state.lang];
  document.documentElement.lang = state.lang;

  const setText = (sel, val) => { const el = $(sel); if (el) el.textContent = val; };

  safely(() => setText("#role", t.role));
  safely(() => setText("#hero-title", t.heroTitle));
  safely(() => setText("#hero-lead", t.heroLead));
  safely(() => setText("#cta-cv", t.ctaCV));
  safely(() => setText("#tab-about", t.tabAbout));
  safely(() => setText("#tab-projects", t.tabProjects));
  safely(() => setText("#tab-experience", t.tabExperience));
  safely(() => setText("#tab-contact", t.tabContact));
  safely(() => setText("#projects-header", t.projHeader));
  safely(() => { const e=$("#proj1 .title"); if(e) e.textContent=t.proj1Title; });
  safely(() => { const e=$("#proj1 .desc");  if(e) e.textContent=t.proj1Desc; });
  safely(() => { const e=$("#proj2 .title"); if(e) e.textContent=t.proj2Title; });
  safely(() => { const e=$("#proj2 .desc");  if(e) e.textContent=t.proj2Desc; });
  safely(() => { const e=$("#proj3 .title"); if(e) e.textContent=t.proj3Title; });
  safely(() => { const e=$("#proj3 .desc");  if(e) e.textContent=t.proj3Desc; });
  safely(() => setText("#exp-header", t.expHeader));

  // expList
  safely(() => {
    const expList = $("#exp-list");
    if (expList) {
      expList.innerHTML = "";
      t.expList.forEach(([k, v]) => {
        const row = document.createElement("div");
        row.className = "kv";
        row.innerHTML = `<div class="k">${k}</div><div class="v">${v}</div>`;
        expList.appendChild(row);
      });
    }
  });

  safely(() => setText("#about-body", t.aboutBody));

  // badges
  safely(() => {
    const c = $("#about-badges");
    if (c) {
      c.innerHTML = "";
      t.aboutBadges.forEach(txt => {
        const b = document.createElement("span");
        b.className = "badge";
        b.textContent = txt;
        c.appendChild(b);
      });
    }
  });

  safely(() => setText("#contact-header", t.contactHeader));
  safely(() => setText("#contact-lead", t.contactLead));
  safely(() => setText("#btn-email", t.contactBtnEmail));
  safely(() => setText("#btn-github", t.contactBtnGithub));
  safely(() => setText("#btn-linkedin", t.contactBtnLinkedin));

  safely(() => {
    $$(".link-code").forEach(a => a.textContent = t.linkCode);
    $$(".link-demo").forEach(a => a.textContent = t.linkDemo);
  });

  safely(() => {
    const langBtn = $("#lang-btn");
    if (langBtn) {
      langBtn.textContent = t.langBtn;
      langBtn.setAttribute("aria-label", t.ariaLang);
    }
  });

  safely(() => { const f=$("#footer"); if(f) f.textContent = t.footer; });
  safely(() => { document.title = t.docTitle; });

  // Agora traduz QUALQUER outro texto que esteja aparecendo
  translateTextNodes(state.lang);
  translateAttributes(state.lang);
}

/* tabs acessíveis */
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
      // garante que o painel aberto também esteja no idioma atual
      applyLang();
    });
  });
  $("#tab-about")?.click();
}

function toggleLang() {
  state.lang = state.lang === "pt" ? "en" : "pt";
  localStorage.setItem("lang", state.lang);
  applyLang();
}

document.addEventListener("DOMContentLoaded", () => {
  $("#lang-btn")?.addEventListener("click", toggleLang);
  setupTabs();
  applyLang();
});
