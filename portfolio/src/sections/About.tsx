const formations = [
  {
    title: "Bachelor Data Science & IA",
    sub: "ETNA Paris — 2e année",
    date: "2025–2028",
  },
  {
    title: "L1 Sciences pour l'ingénieur",
    sub: "Université d'Évry",
    date: "2018–2019",
  },
];

const skills = [
  {
    label: "Data & ML",
    items: ["Python", "pandas", "scikit-learn", "SQL", "Machine Learning", "NLP"],
  },
  {
    label: "Visualisation",
    items: ["Power BI", "Streamlit", "Matplotlib", "Seaborn"],
  },
  { label: "Outils", items: ["Git", "Docker", "MongoDB", "Jupyter", "Linux"] },
  { label: "Bonus", items: ["React", "TypeScript", "Figma"] },
];

const langues = ["Espagnol (natif)", "Français", "Anglais (B2)"];

const About = () => {
  return (
    <section id="about" className="about-section">
      {/* LEFT */}
      <div className="about-left">
        <p className="sec-eyebrow">Mon parcours</p>
        <h2 className="sec-title about-title">À propos</h2>
        <div className="about-copy">
          <p>
            Je suis en 2e année de <strong>Bachelor Data Science &amp; IA</strong>{" "}
            à l'ETNA. Ce qui me plaît dans la data, c'est le moment où un jeu de données en
            désordre finit par répondre à une vraie question : pourquoi les
            trains sont en retard, ce que les clients d'un supermarché achètent
            vraiment, de quoi parle un livre.
          </p>
          <p>
            J'ai travaillé sur du machine learning, du NLP et des dashboards, et
            je cherche maintenant une <strong>alternance</strong> pour mettre ça
            au service d'une équipe data.
          </p>
        </div>
        <a
          href={`${import.meta.env.BASE_URL}Daniel-Sosa-Merino.pdf`}
          download
          className="btn-outline"
        >
          Télécharger le CV ↓
        </a>
      </div>

      {/* RIGHT */}
      <div className="about-right">
        <p className="sec-eyebrow">Formation</p>
        <div className="exp-list">
          {formations.map((f) => (
            <div key={f.title} className="exp-row">
              <div>
                <div className="exp-title">{f.title}</div>
                <div className="exp-sub">{f.sub}</div>
              </div>
              <div className="exp-date">{f.date}</div>
            </div>
          ))}
        </div>

        <div className="skills-wrap">
          <p className="skills-label">Compétences</p>
          {skills.map((group) => (
            <div key={group.label} className="skill-group">
              <p className="skill-group-label">{group.label}</p>
              <div className="chips">
                {group.items.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="langues-wrap">
          <p className="langues-label">Langues</p>
          <div className="chips">
            {langues.map((l) => (
              <span key={l} className="chip">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
