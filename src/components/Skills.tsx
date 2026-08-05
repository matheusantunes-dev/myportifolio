import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <section className="container section" id="skills" data-reveal>
      <h2>Tecnologias</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <div className="tech-grid">
              {group.items.map((item) => (
                <span key={item} className="tech">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}