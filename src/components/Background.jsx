function Resume() {
  // Education and certificate data drives the shared background timeline and card grids.
  const education = [
    {
      qualification: 'B.Tech – AI & Data Science',
      institution: "Progressive Education Society's Modern College of Engineering",
      period: 'Jul 2024 – Present',
      grade: 'Grade: 8.5 CGPA',
    },
    {
      qualification: 'Higher Secondary Education – Science',
      institution: 'MIT Junior College',
      period: 'Aug 2022 – Mar 2024',
      grade: '12th Boards: 70%',
    },
    {
      qualification: 'School (upto 10th)',
      institution: 'Bharatiya Vidya Bhavan (BVB)',
      period: 'Jul 2009 – Apr 2022',
      grade: '10th Boards: 84.6%',
    },
  ];

  const certificates = [
    {
      title: 'Prompt Engineering',
      issuer: 'Vanderbilt University',
      date: 'Feb 2026',
      skills: 'Prompt Engineering',
      credentialId: 'https://www.coursera.org/account/accomplishments/specialization/certificate/KPGMYNDEO0YS',
      pdf: '/certificates/prompt-engineering.pdf',
    },
    {
      title: 'Introduction to Git and GitHub',
      issuer: 'Google · Coursera',
      date: 'Jan 2026',
      skills: 'Git, GitHub, Version Control',
      credentialId: 'https://www.coursera.org/account/accomplishments/verify/06GTXYUE5XJ7',
      pdf: '/certificates/git-and-github.pdf',
    },
    {
      title: 'C++ Training',
      issuer: 'Spoken Tutorial · IIT Bombay',
      date: 'Dec 2025',
      skills: 'C++',
      pdf: '/certificates/cpp-training.pdf',
    },
    {
      title: 'Python Training',
      issuer: 'Spoken Tutorial · IIT Bombay',
      date: 'Dec 2024',
      skills: 'Python',
      pdf: '/certificates/python-training.pdf',
    },
    {
      title: 'C Training',
      issuer: 'Spoken Tutorial · IIT Bombay',
      date: 'Dec 2024',
      skills: 'C Programming',
      pdf: '/certificates/c-training.pdf',
    },
  ];

  return (
    <>
    <section id="background" className="background-section">
      <p className="section-eyebrow">07 / BACKGROUND</p>
      <h2>Education</h2>

      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-item" key={item.institution}>
            <div className="education-timeline">
              <span className="education-dot" />
              {index !== education.length - 1 && (
                <span className="education-line" />
              )}
            </div>

            <div className="education-details">
              <div className="education-heading">
                <h3>{item.qualification}</h3>
                <time>{item.period}</time>
              </div>

              <p className="education-institution">{item.institution}</p>

              <span className="education-grade">{item.grade}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="certificates-section">
        <div className="certificates-heading">
          <h3>Certificates & Training</h3>
          <span>Pretentious PDFs</span>
        </div>

        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={certificate.title}>
              <div className="certificate-topline">
                <time>{certificate.date}</time>
                <span>Certificate</span>
              </div>

              <div className="certificate-details">
                <h4>{certificate.title}</h4>
                <p>{certificate.issuer}</p>
              </div>

              <div className="certificate-skills">
                {certificate.skills.split(',').map((skill) => (
                  <span key={skill.trim()}>{skill.trim()}</span>
                ))}
              </div>


              <div className="certificate-links">
                {certificate.credentialId && (
                  <a
                    href={certificate.credentialId}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certificate.title} credential`}
                  >
                    View Credential ↗
                  </a>
                )}

                {certificate.pdf && (
                  <a
                    href={certificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certificate.title} certificate PDF`}
                  >
                    View PDF ↗
                  </a>
                )}
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="resume" className="resume-section">
      <div className="resume-preview">
        <p className="resume-section-eyebrow">08 / RESUME</p>
        <h2>The short <span className="title-accent">version.</span></h2>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-button"
        >
          View My Resume ↗
        </a>
      </div>
    </section>
    </>
  );
}

export default Resume;