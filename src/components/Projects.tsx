import { useState } from "react";
import { projects } from "../data/projects";
import { OtherProjectsModal } from "./OtherProjectsModal";

export function Projects() {
  const [showOthers, setShowOthers] = useState(false);

  return (
    <section className="container section" id="projects" data-reveal>
      <h2>Projetos</h2>

      <div className="grid cols-2">
        {projects.map((project) => (
          <article key={project.name} className="project-card">
            <div className="project-head">
              <h3>{project.name}</h3>
              {project.badge && <span className="badge">{project.badge}</span>}
            </div>

            <p>{project.description}</p>

            {project.status && <p className="project-status">{project.status}</p>}

            <div className="tech-list">
              {project.tech.map((tech) => (
                <span key={tech} className="tech">
                  {tech}
                </span>
              ))}
            </div>

            {project.link ? (
              <a
                className="btn ghost"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel ?? "Ver projeto"}
              </a>
            ) : (
              <span className="btn ghost disabled" aria-hidden="true">
                Sem código aberto
              </span>
            )}
          </article>
        ))}
      </div>

      <button
        type="button"
        className="btn primary more-projects"
        onClick={() => setShowOthers(true)}
      >
        Outros projetos publicados
      </button>

      <OtherProjectsModal
        open={showOthers}
        onClose={() => setShowOthers(false)}
      />
    </section>
  );
}