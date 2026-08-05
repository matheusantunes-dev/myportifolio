import { profile } from "../data/profile";

export function Contact() {
  const items = [
    {
      title: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      title: "Telefone / WhatsApp",
      value: profile.phone,
      href: profile.whatsapp,
    },
    { title: "LinkedIn", value: profile.linkedin, href: profile.linkedin },
    { title: "GitHub", value: profile.github, href: profile.github },
    { title: "Portfólio", value: profile.portfolio, href: profile.portfolio },
    { title: "Localização", value: profile.location },
  ];

  return (
    <section className="container section" id="contact" data-reveal>
      <h2>Contato</h2>

      <p className="lead">
        Estou disponível para conversar sobre oportunidades, projetos ou
        colaborações em desenvolvimento web e mobile.
      </p>

      <div className="contact-grid">
        {items.map((item) => (
          <div key={item.title} className="contact-card">
            <h3>{item.title}</h3>
            {item.href ? (
              <a
                href={item.href}
                {...(item.title !== "Email" &&
                item.title !== "Telefone / WhatsApp"
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {item.value}
              </a>
            ) : (
              <p>{item.value}</p>
            )}
          </div>
        ))}
      </div>

      <a
        className="btn primary"
        href={profile.cv}
        download="Curriculo-Matheus-Antunes-Reis.pdf"
      >
        Baixar currículo (PDF)
      </a>
    </section>
  );
}