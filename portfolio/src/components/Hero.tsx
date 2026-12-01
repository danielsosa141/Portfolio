const Hero = () => {
  return (
    <section id="home" className="hero">
      <p className="hero-eyebrow">
        Étudiant 2e année · Bachelor Data Science &amp; IA — ETNA
      </p>
      <h1 className="hero-name">
        Daniel
        <br />
        Sosa
      </h1>
      <div className="hero-bottom">
        <p className="hero-desc">
          Je transforme des données brutes en analyses et en modèles utiles :
          nettoyage, machine learning, NLP, dashboards.
        </p>
        <div className="hero-badges">
          <span className="badge">
            <span className="badge-dot pulse"></span>
            Recherche une alternance Data / IA — démarrage avant le 16 janvier
            2027
          </span>
          <span className="badge">1 vendredi sur 3 à l'école · Paris</span>
        </div>
      </div>
    </section>
  );
};
export default Hero;
