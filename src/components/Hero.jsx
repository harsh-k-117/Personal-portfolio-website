function Hero () {
    const handleProjectsClick = () => {
        document.getElementById('projects')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    return (
        <section className='hero'>

            <p className="hero-eyebrow">
                AI & DATA SCIENCE STUDENT
            </p>

            <h1>Hello, I'm <span>Harsh Kulkarni</span></h1>

            <p className="hero-description">
                Curious by nature. Interested in technology, problem-solving,
                and building things that make a difference.
            </p>

            <button 
            className="hero-button"
            onClick={handleProjectsClick}>
                Explore My Work<span>↗</span>
            </button>
            
        </section>
    );
}

export default Hero;