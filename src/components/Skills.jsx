function Skills() {
  const skillCategories = [
    {
      title: 'Programming & Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Python', 'Java', 'C/C++']
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'Prompt Engineering', 'Vibe Coding']
    },
    {
      title: 'Core Competencies',
      skills: ['DSA', 'Communication', 'Leadership', 'Teamwork', 'Documentation', 'English']
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <p className="section-eyebrow">WHAT I WORK WITH</p>

      <h2>Skills & Technologies</h2>

      <div className="skill-categories">
        {skillCategories.map((category) => (
          <div className="skill-category" key={category.title}>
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