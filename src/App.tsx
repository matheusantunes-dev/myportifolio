diff --git a/src/App.tsx b/src/App.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..1350d15ad8ad046ab297e3f7a78cb3cfa3790c18
--- /dev/null
+++ b/src/App.tsx
@@ -0,0 +1,132 @@
+type Pillar = {
+  title: string;
+  text: string;
+};
+
+type Project = {
+  name: string;
+  role: string;
+  impact: string;
+  summary: string;
+};
+
+const pillars: Pillar[] = [
+  {
+    title: 'Visão de Produto',
+    text: 'Conecto estratégia de negócio, experiência do usuário e viabilidade técnica para construir produtos digitais com foco em resultado.',
+  },
+  {
+    title: 'Engenharia Front-end',
+    text: 'Arquitetura de interfaces escaláveis com React + TypeScript, design system consistente e alta performance em produção.',
+  },
+  {
+    title: 'Execução Orientada a Métricas',
+    text: 'Definição de KPIs, instrumentação analítica e ciclos contínuos de otimização para aumentar conversão, retenção e satisfação.',
+  },
+];
+
+const projects: Project[] = [
+  {
+    name: 'Plataforma SaaS B2B',
+    role: 'Lead Front-end / Product Partner',
+    impact: 'Redução de 38% no tempo de onboarding e aumento de 24% na ativação nos primeiros 14 dias.',
+    summary:
+      'Reestruturei os fluxos de ativação, implementei componentes reutilizáveis e melhorei o tempo de carregamento inicial com splitting de rotas.',
+  },
+  {
+    name: 'E-commerce Premium',
+    role: 'Front-end Engineer',
+    impact: 'Crescimento de 19% na taxa de conversão mobile e queda de 31% no abandono de checkout.',
+    summary:
+      'Redesenhei jornadas críticas do funil, otimizei rendering acima da dobra e conduzi testes A/B para validar hipóteses de UX.',
+  },
+  {
+    name: 'Portal de Dados Corporativos',
+    role: 'Senior Product Developer',
+    impact: 'Economia anual estimada de 1.2 mil horas operacionais com automações de interface e fluxos self-service.',
+    summary:
+      'Desenvolvi dashboard com visualizações estratégicas e filtros avançados, elevando autonomia de áreas de negócio.',
+  },
+];
+
+const services: string[] = [
+  'Concepção e evolução de produtos digitais (discovery → delivery)',
+  'Arquitetura front-end moderna em React, TypeScript e design systems',
+  'Auditoria de UX e performance com plano de implementação executável',
+  'Mentoria técnica e padronização de qualidade para times de engenharia',
+];
+
+const App = () => {
+  return (
+    <div className="app">
+      <header className="hero container">
+        <p className="tag">PORTFÓLIO PROFISSIONAL</p>
+        <h1>Construo produtos digitais sofisticados que geram resultado real.</h1>
+        <p className="lead">
+          Este não é um currículo: é uma vitrine estratégica de entrega, qualidade técnica e impacto
+          de negócio em projetos de alto nível.
+        </p>
+        <div className="cta-row">
+          <a className="btn primary" href="#cases">
+            Ver cases
+          </a>
+          <a className="btn ghost" href="#contato">
+            Iniciar projeto
+          </a>
+        </div>
+      </header>
+
+      <main>
+        <section className="container section" id="diferenciais">
+          <h2>Diferenciais</h2>
+          <div className="grid cols-3">
+            {pillars.map((item) => (
+              <article key={item.title} className="card">
+                <h3>{item.title}</h3>
+                <p>{item.text}</p>
+              </article>
+            ))}
+          </div>
+        </section>
+
+        <section className="container section" id="cases">
+          <h2>Cases em destaque</h2>
+          <div className="grid cols-1">
+            {projects.map((project) => (
+              <article key={project.name} className="case">
+                <div>
+                  <p className="case-role">{project.role}</p>
+                  <h3>{project.name}</h3>
+                  <p>{project.summary}</p>
+                </div>
+                <p className="impact">{project.impact}</p>
+              </article>
+            ))}
+          </div>
+        </section>
+
+        <section className="container section" id="servicos">
+          <h2>Como posso agregar</h2>
+          <ul className="service-list">
+            {services.map((service) => (
+              <li key={service}>{service}</li>
+            ))}
+          </ul>
+        </section>
+      </main>
+
+      <footer className="container footer" id="contato">
+        <h2>Vamos construir algo de alto impacto?</h2>
+        <p>
+          Disponível para projetos estratégicos, colaboração com squads e consultoria de evolução de
+          produtos digitais.
+        </p>
+        <a className="btn primary" href="mailto:contato@portfolio.dev">
+          contato@portfolio.dev
+        </a>
+      </footer>
+    </div>
+  );
+};
+
+(window as any).App = App;
