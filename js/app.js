/* i18n PT/EN — traduz tudo no HTML, inclusive <h3> da Experiência */
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

const i18n = {
  pt: {
    role: "Desenvolvedor Web Front-End/ Back-End",
    heroTitle: "Matheus Antunes Reis",
    heroLead: "Desenvolvedor focado em soluções simples, seguras e eficientes. UX/UI, responsividade e código limpo.",
    ctaProjects: "Ver Projetos",
    ctaCV: "Baixar CV",
    tabAbout: "Sobre",
    tabProjects: "Projetos",
    tabExperience: "Experiência",
    tabContact: "Contato",
    aboutBody: "Trabalho com desenvolvimento web, automações e produtos que resolvem problemas reais. Trago uma visão prática de quem vive Contabilidade e Tecnologia.",
    aboutBadges: ["HTML","CSS","JavaScript","UX/UI","Acessibilidade","SEO","Git/GitHub","Node.js", "PHP(básco)", "SQL(básico)", "SQLite(Básico)", "PostgreSQL(básico)", "Figma"],
    projHeader: "Projetos em destaque",
    proj1Title: "Proconsvate — Programa de Conscientização de Vidas Aquáticas e Terrestres",
    proj1Desc: "Projeto acadêmico para a conscientização ambiental com parceria ás ODS",
    proj2Title: "WhatsZ Link Converter",
    proj2Desc: "Converte números em links diretos para abrir conversa no WhatsApp.",
    proj3Title: "Genius — Jogo de Memória",
    proj3Desc: "Implementação do clássico jogo Genius. Lógica simples e responsiva.",
    linkCode: "Código",
    linkDemo: "Demo",
    expHeader: "Perfil e detalhes",
    expIntro: "Desenvolvedor Web Júnior, com experiência prática desde 2022 no desenvolvimento de aplicações e soluções web voltadas para problemas reais de negócio. Atua na criação de sistemas, sites e automações, abrangendo tanto o Front-end quanto o Back-end, com foco em código organizado, boas práticas e usabilidade. Possui vivência em projetos freelance e acadêmicos, incluindo desenvolvimento de aplicações completas, automações com Node.js e Python, integração com bancos de dados e criação de interfaces responsivas. Participou do projeto acadêmico PROCONSVATE, contribuindo no desenvolvimento do site institucional. Experiência anterior na área fiscal contábil, trazendo visão analítica, responsabilidade com dados e entendimento de processos empresariais, o que contribui para o desenvolvimento de soluções mais alinhadas às necessidades do negócio.",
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
    footer: "© " + new Date().getFullYear() + " Matheus Antunes Reis. Todos os direitos reservados.",
    langBtn: "EN",
    ariaLang: "Mudar idioma",
    docTitle: "Matheus Antunes — Portfólio",
  },
  en: {
    role: "Web Developer Front-End/ Back-End",
    heroTitle: "Matheus Antunes Reis",
    heroLead: "Developer focused on simple, secure, and efficient solutions. UX/UI, responsive design, and clean code.",
    ctaProjects: "View Projects",
    ctaCV: "Download CV",
    tabAbout: "About",
    tabProjects: "Projects",
    tabExperience: "Experience",
    tabContact: "Contact",
    aboutBody: "I build web apps, automations, and products that solve real problems. I bring a practical view from both Accounting and Technology.",
    aboutBadges: ["HTML","CSS","JavaScript","UX/UI","Accessibility","SEO","Git/GitHub","Node.js", "PHP (basic)", "SQL (basic)", "SQLite (basic)", "PostgreSQL (basic)", "Figma"],
    projHeader: "Featured projects",
    proj1Title: "Proconsvate - Aquatic and Terrestrial Life Awareness Program",
    proj1Desc: "Academic project for environmental awareness in partnership with the ODS.",
    proj2Title: "WhatsZ Link Converter",
    proj2Desc: "Convert phone numbers into direct WhatsApp chat links.",
    proj3Title: "Genius — Memory Game",
    proj3Desc: "Classic Simon-like memory game. Simple and responsive.",
    linkCode: "Code",
    linkDemo: "Live demo",
    expHeader: "Profile and details",
    expIntro: "Junior Web Developer with practical experience since 2022 in developing web applications and solutions focused on real business problems. Works on creating systems, websites, and automations, covering both front-end and back-end, with a focus on organized code, best practices, and usability. Has experience in freelance and academic projects, including the development of complete applications, automations with Node.js and Python, database integration, and the creation of responsive interfaces. Participated in the PROCONSVATE academic project, contributing to the development of the institutional website. Previous experience in the accounting and tax area, bringing analytical vision, responsibility with data, and understanding of business processes, which contributes to the development of solutions more aligned with business needs.",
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
    footer: "© " + new Date().getFullYear() + " Matheus Antunes Reis. All rights reserved.",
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

/* monta pares para busca/substituição global */
const maps = (() => {
  const pairs = [];
  const collect = (a, b) => {
    if (typeof a === "string" && typeof b === "string") { pairs.push([a, b]); return; }
    if (Array.isArray(a) && Array.isArray(b)) { for (let i=0;i<Math.min(a.length,b.length);i++) collect(a[i], b[i]); return; }
    if (a && b && typeof a === "object" && typeof b === "object") { for (const k of Object.keys(a)) if (k in b) collect(a[k], b[k]); }
  };
  collect(i18n.pt, i18n.en);
  const uniq = (arr) => {
    const set = new Set(), out = [];
    arr.sort((x,y)=>y[0].length-x[0].length).forEach(([from,to])=>{
      const k = from+"→"+to; if(!set.has(k)){ set.add(k); out.push([from,to]); }
    });
    return out;
  };
  const clean = uniq(pairs);
  const mapPTtoEN = new Map(clean);
  const mapENtoPT = new Map(clean.map(([pt,en])=>[en,pt]));
  const fromPT = Array.from(mapPTtoEN.keys()).sort((a,b)=>b.length-a.length);
  const fromEN = Array.from(mapENtoPT.keys()).sort((a,b)=>b.length-a.length);
  return { mapPTtoEN, mapENtoPT, fromPT, fromEN };
})();

const safely = (fn) => { try { fn(); } catch {} };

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

function translateTextNodes(toLang) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node){
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    const nv = replaceUsingMap(n.nodeValue, toLang);
    if (nv !== n.nodeValue) n.nodeValue = nv;
  });
}

function translateAttributes(toLang) {
  const attrs = ["aria-label","title","alt","placeholder"];
  $$("*").forEach(el=>{
    attrs.forEach(a=>{
      const v = el.getAttribute(a); if(!v) return;
      const nv = replaceUsingMap(v, toLang);
      if (nv !== v) el.setAttribute(a, nv);
    });
  });
  document.title = replaceUsingMap(document.title, toLang);
}

function applyLang() {
  const t = i18n[state.lang];
  document.documentElement.lang = state.lang;

  const setText = (sel, val) => { const el=$(sel); if(el) el.textContent=val; };

  safely(()=>setText("#role", t.role));
  safely(()=>setText("#hero-title", t.heroTitle));
  safely(()=>setText("#hero-lead", t.heroLead));
  safely(()=>setText("#cta-cv", t.ctaCV));
  safely(()=>setText("#tab-about", t.tabAbout));
  safely(()=>setText("#tab-projects", t.tabProjects));
  safely(()=>setText("#tab-experience", t.tabExperience));
  safely(()=>setText("#tab-contact", t.tabContact));

  safely(()=>setText("#projects-header", t.projHeader));
  safely(()=>{ const e=$("#proj1 .title"); if(e) e.textContent=t.proj1Title; });
  safely(()=>{ const e=$("#proj1 .desc");  if(e) e.textContent=t.proj1Desc;  });
  safely(()=>{ const e=$("#proj2 .title"); if(e) e.textContent=t.proj2Title; });
  safely(()=>{ const e=$("#proj2 .desc");  if(e) e.textContent=t.proj2Desc;  });
  safely(()=>{ const e=$("#proj3 .title"); if(e) e.textContent=t.proj3Title; });
  safely(()=>{ const e=$("#proj3 .desc");  if(e) e.textContent=t.proj3Desc;  });

  safely(()=>setText("#exp-header", t.expHeader));
  // novo: aplica diretamente o <h3> da Experiência
  safely(()=>{ const e=$("#panel-experience h3"); if(e) e.textContent = t.expIntro; });

  safely(()=>{
    const expList=$("#exp-list"); if(!expList) return;
    expList.innerHTML="";
    t.expList.forEach(([k,v])=>{
      const row=document.createElement("div");
      row.className="kv";
      row.innerHTML=`<div class="k">${k}</div><div class="v">${v}</div>`;
      expList.appendChild(row);
    });
  });

  safely(()=>setText("#about-body", t.aboutBody));
  safely(()=>{
    const c=$("#about-badges"); if(!c) return;
    c.innerHTML=""; t.aboutBadges.forEach(txt=>{
      const b=document.createElement("span"); b.className="badge"; b.textContent=txt; c.appendChild(b);
    });
  });

  safely(()=>setText("#contact-header", t.contactHeader));
  safely(()=>setText("#contact-lead", t.contactLead));
  safely(()=>setText("#btn-email", t.contactBtnEmail));
  safely(()=>setText("#btn-github", t.contactBtnGithub));
  safely(()=>setText("#btn-linkedin", t.contactBtnLinkedin));
  safely(()=>{$$(".link-code").forEach(a=>a.textContent=t.linkCode); $$(".link-demo").forEach(a=>a.textContent=t.linkDemo);});
  safely(()=>{ const b=$("#lang-btn"); if(b){ b.textContent=t.langBtn; b.setAttribute("aria-label", t.ariaLang);} });
  safely(()=>{ const f=$("#footer"); if(f) f.textContent=t.footer; });
  safely(()=>{ document.title = t.docTitle; });

  // varredura global para qualquer outro texto
  translateTextNodes(state.lang);
  translateAttributes(state.lang);
}

function setupTabs(){
  const tabs = $$(".tab");
  const panels = $$(".tabpanel");
  tabs.forEach(tab=>{
    tab.addEventListener("click", ()=>{
      const id = tab.getAttribute("aria-controls");
      tabs.forEach(t=>t.setAttribute("aria-selected","false"));
      tab.setAttribute("aria-selected","true");
      panels.forEach(p=>p.classList.remove("active"));
      $("#"+id).classList.add("active");
      applyLang();
    });
  });
  $("#tab-about")?.click();
}

function toggleLang(){
  state.lang = state.lang === "pt" ? "en" : "pt";
  localStorage.setItem("lang", state.lang);
  applyLang();
}

document.addEventListener("DOMContentLoaded", ()=>{
  $("#lang-btn")?.addEventListener("click", toggleLang);
  setupTabs();
  applyLang();
});
