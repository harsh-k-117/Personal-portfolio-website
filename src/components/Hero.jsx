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
        I’m an AI and Data Science student working on software, data
        analysis and sensor-based projects.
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