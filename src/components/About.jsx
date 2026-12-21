import aboutImage from '../assets/about-image.png';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-layout">

        <div className="about-content">
          <p className="section-eyebrow">A LITTLE ABOUT ME</p>

          <h2>Curiosity drives everything I do.</h2>

          <p className="about-description">
            I'm an Artificial Intelligence and Data Science student
            with an interest in technology and software development.

            I enjoy understanding how things work, experimenting with
            new ideas, and learning through hands-on projects.

            Outside academics, I'm exploring web development and
            continuously expanding my skills one project at a time.            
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