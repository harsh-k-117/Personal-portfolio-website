function Resume() {
  return (
    <section id="resume" className="resume-section">
      <p className="section-eyebrow">MY BACKGROUND</p>

      <h2>Resume</h2>

      <p className="resume-description">
        Interested in learning more about my education, technical
        skills, and experience? You can find the details in my resume.
      </p>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="resume-button"
      >
        View Resume <span>↗</span>
      </a>
    </section>
  );
}

export default Resume;