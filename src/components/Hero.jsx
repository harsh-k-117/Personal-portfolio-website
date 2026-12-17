function Hero () {
    const handleProjectsClick = () => {
        document.getElementById('projects')?.scrollIntoView({
            behavior: 'smooth'
        });
    };

    return (
        <section className='hero'>
            <h1>Hello, I'm Harsh Kulkarni</h1>
            <button onClick={handleProjectsClick}>
                View My Projects
            </button>
        </section>
    );
}

export default Hero;