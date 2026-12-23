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
    </section>
  );
}

export default Skills;