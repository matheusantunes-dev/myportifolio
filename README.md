diff --git a/README.md b/README.md
index 3f3ed4882aea6f5d85fe9ca2e2f81e2cca5a7acb..3bcce1e8150055852259beb20b3c8f94b614baff 100644
--- a/README.md
+++ b/README.md
@@ -1,98 +1,24 @@
-# Matheus Antunes Reis
+# Portfólio Profissional em React + TSX
 
-## Desenvolvedor Web Júnior | Front-end
+Este projeto foi reconstruído para um formato de portfólio premium em React.
 
-📍 Brasília de Minas - MG  
-📞 (38) 98806-4942  
-📧 matheusantunesreis6@gmail.com  
+## Como executar
 
-🔗 [Portfólio](https://portifoliomatheusmr.netlify.app/)  
-🔗 [LinkedIn](https://www.linkedin.com/in/mathusantunes-dev)
+Como o ambiente pode bloquear `npm install`, esta versão também funciona sem build local:
 
----
+1. Sirva a pasta com um servidor HTTP simples:
 
-## 🧑‍💻 Resumo Profissional
+```bash
+python -m http.server 4173
+```
 
-Desenvolvedor Web Júnior com experiência prática desde 2022 na criação de aplicações web, automações
-e soluções digitais voltadas para problemas reais de negócio. Atua tanto no desenvolvimento Front-end
-quanto Back-end, utilizando JavaScript, Node.js e bancos de dados relacionais.
-Possui experiência em projetos freelance, desenvolvimento de ferramentas web, automações em Node.js e
-utilitários em Python. Participou de projeto acadêmico com desenvolvimento completo de site institucional.
-Experiência anterior na área fiscal-contábil, agregando visão analítica, atenção a detalhes e entendimento
-de processos empresariais, contribuindo para a criação de soluções mais alinhadas às necessidades do
-negócio.
+2. Acesse:
 
----
+```text
+http://localhost:4173
+```
 
-## 💼 Experiência Profissional
+## Observação técnica
 
-### Desenvolvedor Web Freelancer  
-**2022 - Atual**
-
-- Desenvolvimento de aplicações web e web games utilizando HTML, CSS e JavaScript.
-- Criação de ferramenta para conversão automática de números telefônicos para padrão
-  WhatsApp, facilitando campanhas comerciais e reduzindo erros manuais.
-- Desenvolvimento de sites para afiliados de e-commerce com foco em performance e
-  usabilidade.
-- Criação de automações com Node.js para otimização de processos internos em empresa
-  de médio porte.
-- Desenvolvimento de utilitários em Python, incluindo scripts para cálculos específicos
-  sob demanda empresarial.
-- Integração com bancos de dados relacionais em projetos back-end.
-
-
----
-
-## 🎓 Formação Acadêmica
-
-### Instituto Gênesis  
-**2022 - 2023**  
-Curso Técnico em Informática
-
-- Projetos práticos desenvolvidos  
-- Aplicação de conhecimentos técnicos  
-- Atividades em laboratório  
-- Experiência com suporte técnico  
-
-### Faculdade Uninter  
-**2024 - Atual**  
-Bacharelado em Sistemas de Informação
-
-- Disciplinas relevantes em andamento  
-- Projetos acadêmicos  (PROCONSVATE)
-- Tecnologias estudadas  
-- Fundamentos de desenvolvimento de sistemas  
-
----
-
-## 🛠️ Habilidades Técnicas
-
-## Front-end
-- HTML5(Intermediário);
-- JavaScript(Intermediário);
-- CSS3(Intermediário);
-- Tailwind CSS (Básico);
-- React (Intermediário).
-
-## Back-End
-- Node.js (Intermediário);
-- Python (Intermediário).
-
-## Banco de Dados
-- MySQL (Básico);
-- PostgreSQL (Básico);
-- SQLite (Básico);
-- SQL (Básico);
-
-## Ferramentas
-- Git (Intermediário);
-- GitHub (Intermediário);
-- Figma (Intermediário);
-
-
----
-
-## 🌎 Idiomas
-
-- **Inglês** – Básico / Intermediário  
-- **Espanhol** – Básico / Intermediário
+- Interface em React com arquivos TSX (`src/App.tsx` e `src/main.tsx`).
+- Transpilação no navegador via Babel Standalone (CDN), evitando tela branca quando o build local não está disponível.
