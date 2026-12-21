function Hero() {
  const handleProjectsClick = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section className="hero">

      <p className="hero-eyebrow">
        AI & DATA SCIENCE STUDENT
      </p>

      <h1>
        Harsh <span> Kulkarni.</span>
      </h1>

      <p className="hero-description">
        Still figuring a lot out; but having a good time working on data analysis,
        DSA and software development with some serious amount of VibeCoding.
      </p>

      <div className="hero-actions">
        <button onClick={handleProjectsClick}>
          Explore My Work <span>↗</span>
        </button>

        <button onClick={handleContactClick}>
          Get in Touch
        </button>
      </div>

    </section>
  );
}

export default Hero;