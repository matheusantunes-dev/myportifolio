import { profile } from "../data/profile";

export function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-head" data-reveal>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-tech">{profile.techLine}</p>
        <p className="hero-location">{profile.location}</p>
      </div>

      <img
        src={profile.photo}
        alt="Foto de Matheus Antunes Reis"
        className="profile-photo"
        data-reveal
      />

      <div className="hero-body" data-reveal>
        <p className="lead">{profile.summary}</p>

        <div className="hero-actions">
          <a className="btn primary" href="#projects">
            Ver projetos
          </a>
          <a
            className="btn ghost"
            href={profile.cv}
            download="Curriculo-Matheus-Antunes-Reis.pdf"
          >
            Baixar currículo
          </a>
        </div>
      </div>
    </section>
  );
}