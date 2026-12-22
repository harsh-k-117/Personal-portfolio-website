import aboutImage from '../assets/about-image.png';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-layout">

        <div className="about-content">
          <p className="section-eyebrow">03 / A LITTLE ABOUT ME</p>

          <h2>Mostly curious and often <span className="title-accent">caffeinated.</span></h2>

          <p className="about-description">
            I'm a T.Y. B.Tech AI & Data Science student who loves to find patterns, making sense of numbers, and using code to solve real problems.
            <br />
            I'm learning Web Development (as a side quest).
            Outside academics, you'll find me comparing coffee roast profiles and trying new energy drinks.       
          </p>
        </div>

        <figure className="about-image">
          <img src={aboutImage} alt="Laptop and a cup of coffee" />
        </figure>

      </div>
    </section>
  );
}

export default About;