import { profile } from "../data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name}. Desenvolvedor Frontend / Mobile Júnior.
        </p>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href={profile.cv}
            download="Curriculo-Matheus-Antunes-Reis.pdf"
            className="cv-topbar"
          >
            Currículo
          </a>
        </div>
      </div>
    </footer>
  );
}