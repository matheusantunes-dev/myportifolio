import { experience } from "../data/experience";

export function Experience() {
  return (
    <section className="container section" id="experience" data-reveal>
      <h2>Experiência</h2>
      <div className="timeline">
        {experience.map((item) => (
          <article key={`${item.role}-${item.company}`} className="timeline-item">
            <div className="timeline-meta">
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-period">
                {item.period} · {item.location}
              </p>
            </div>
            <div className="timeline-body">
              <p>{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {item.tech && (
                <div className="tech-list">
                  {item.tech.map((tech) => (
                    <span key={tech} className="tech">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}