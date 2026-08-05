import { useEffect } from "react";
import { createPortal } from "react-dom";
import { otherProjects } from "../data/projects";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function OtherProjectsModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Outros projetos publicados"
      >
        <div className="modal-head">
          <h3>Outros projetos publicados</h3>
          <button
            type="button"
            className="modal-close"
            aria-label="Fechar"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          {otherProjects.map((project) => (
            <article key={project.name} className="modal-project">
              <h4>{project.name}</h4>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech">
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  className="btn ghost"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.linkLabel ?? "Ver projeto"}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}