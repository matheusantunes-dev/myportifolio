import { profile } from "../data/profile";

export function About() {
  return (
    <section className="container section" id="about" data-reveal>
      <h2>Sobre mim</h2>
      {profile.about.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
}