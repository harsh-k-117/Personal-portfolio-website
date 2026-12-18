function Contact() {
  return (
    <section id="contact" className="contact-section">
      <p className="section-eyebrow">GET IN TOUCH</p>

      <h2>Let's Connect.</h2>

      <p className="contact-description">
        Have an interesting opportunity, a project idea, or simply want
        to connect? Feel free to reach out.
      </p>

      <div className="contact-links">
        <a href="mailto:kulkarniharsh117@gmail.com">
          Email <span>↗</span>
        </a>

        <a href="tel:+91937328476">
          Phone
        </a>

        <a
          href="https://www.linkedin.com/in/harsh-kulkarni-22869a318/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <span>↗</span>
        </a>

        <a
          href="https://github.com/harsh-k-117"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <span>↗</span>
        </a>

        <a
          href="https://leetcode.com/u/harsh-k-117/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LeetCode <span>↗</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;