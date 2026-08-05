import { education, languages } from "../data/education";

export function Education() {
  return (
    <section className="container section" id="education" data-reveal>
      <h2>Formação acadêmica</h2>

      <div className="grid cols-2">
        {education.map((item) => (
          <article key={item.institution} className="education-card">
            <h3>{item.institution}</h3>
            <p>{item.course}</p>
            <p className="education-period">{item.period}</p>
          </article>
        ))}
      </div>

      <h2>Idiomas</h2>

      <div className="grid cols-2">
        {languages.map((language) => (
          <article key={language.name} className="education-card">
            <h3>{language.name}</h3>
            <p>{language.level}</p>
          </article>
        ))}
      </div>
    </section>
  );
}