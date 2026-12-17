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
        Hello, I'm <span>Harsh Kulkarni.</span>
      </h1>

      <p className="hero-description">
        Interested in technology, curious about how things work,
        and always learning something new. I enjoy turning ideas
        into things people can actually use.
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