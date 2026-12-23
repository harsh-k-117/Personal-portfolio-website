function Skills() {
  const skillCategories = [
    {
      title: 'LANGUAGES',
      skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'C/C++']
    },
    {
      title: 'FRAMEWORKS & TOOLS',
      skills: ['React', 'Node.js', 'Git', 'GitHub', 'GitHub Pages']
    },
    {
      title: 'TECHNICAL AREAS',
      skills: ['DSA', 'SQL', 'Full-stack Web Development']
    },
    {
      title: 'ARTIFICIAL INTELLIGENCE',
      skills: ['Prompt Engineering', 'Vibe Coding', 'Claude Code', 'Codex']
    },
    {
      title: 'OTHER',
      skills: ['Documentation', 'Communication', 'Attention to Detail', 'English proficiency']
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-monitor">
        <div className="skills-monitor-display">
          <div className="skills-monitor-webcam" aria-hidden="true">
            <span />
          </div>

          <div className="skills-monitor-screen">
            <div className="skills-monitor-content">
              <p className="section-eyebrow">04 / WHAT I WORK WITH</p>

              <h2>Skills & <span className="title-accent">Technologies.</span></h2>

              <div className="skill-categories">
                {skillCategories.map((category, index) => (
                  <div className="skill-category" key={category.title}>
                    <span className="skill-index">
                      0{index + 1}
                    </span>

                    <h3>{category.title}</h3>

                    <div className="skills">
                      {category.skills.map((skill) => (
                        <span className="skill" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="skills-monitor-chin" aria-hidden="true">
            <span className="skills-monitor-brand">HK DISPLAY</span>
            <span className="skills-monitor-power" />
          </div>
        </div>

        <div className="skills-monitor-neck" aria-hidden="true" />
        <div className="skills-monitor-base" aria-hidden="true" />
      </div>
    </section>
  );
}

export default Skills;