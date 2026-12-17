function Skills () {
    const skills = [
        'HTML',
        'CSS',
        'JavaScript',
        'Python',
        'React.js',
        'Node.js',
        'Git',
        'GitHub',
        'Java',
        'Prompt Engineering',
        'C/C++',
        'DSA',
        'Communication',
        'Leadership',
        'Teamwork'
    ];

    return (
        <section id="skills">
            <h2>Skills</h2>

            <div className="skills">
                {skills.map((skill) =>(
                    <span className="skill" key={skill}>
                        {skill}
                    </span>
                ))}
            </div>
        </section>
    )
}

export default Skills;