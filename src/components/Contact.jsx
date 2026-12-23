function Contact() {
  return (
    <section id="contact" className="contact-section">
      <p className="section-eyebrow">10 / GET IN TOUCH</p>

      <div className="contact-layout">
        <div className="contact-copy">
          <h2>Let's <span className="title-accent">Connect.</span></h2>

          <p className="contact-description">
            Have an opportunity, a project idea or a coffee recommendation?
            Feel free to reach out—or just stalk me professionally.
          </p>
        </div>

        <nav className="contact-links" aria-label="Contact links">
          <a href="mailto:kulkarniharsh117@gmail.com">
            <span>Email</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/harsh-kulkarni-22869a318/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://github.com/harsh-k-117"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://leetcode.com/u/harsh-k-117/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LeetCode</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </section>
  );
}

export default Contact;