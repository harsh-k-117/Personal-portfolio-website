import { smoothScrollToElement } from '../utils/smoothScroll';

function Hero() {
  const handleProjectsClick = () => {
    smoothScrollToElement(document.getElementById('projects'));
  };

  const handleContactClick = () => {
    smoothScrollToElement(document.getElementById('contact'));
  };

  return (
    <section className="hero">

      <p className="hero-eyebrow">
        01 / INTRODUCTION
      </p>

      <h1>
        Harsh <span>Kulkarni.</span>
      </h1>

      <p className="hero-description">
        Still figuring out a lot- but having a good time working on data analysis,
        DSA and software development with some serious amount of Vibe Coding.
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