function Projects () {
    const projects = [
        {
            id: 1,
            title: 'Personal Portfolio Website',
            date: 'December 2026',
            description: 'Work in progress',
            github: 'https://github.com/harsh-k-117/Personal-portfolio-website.git',
            liveDemo: ''
        },
        {
            id: 2,
            title: 'ReRoute | Hackathon Project (Vortexa 3.0)',
            date: 'October 2026',
            description: 'Built a delivery planning system that assigns deliveries to vehicles while keeping to their capacity and time windows. When a road closes, a vehicle breaks down or an urgent delivery comes in, it replans from the current state and keeps finished stops as they are. It also shows which deliveries stayed the same, which changed and which could not be delivered, with a reason for each. Used Python and FastAPI for the planning engine, with a separate checker that validates every plan before it is shown. Built the dashboard in React with vehicle timelines, a route map and a simulation clock. Disruptions can be entered through a form or as text, and the dispatcher has to confirm text reports before they take effect. We built and improved the project using AI-assisted “vibe coding” to help with logic building, debugging and UI design during the 12-hour hackathon. The experience improved my understanding of route planning, testing and working fast as a team.',
            github: 'https://github.com/harsh-k-117/ReRoute.git',
            liveDemo: ''
        },
        {
            id: 3,
            title: 'RuralSaathi | 2nd Prize, SCITECH VILLEGETHON 2026',
            date: 'September 2026',
            description: 'Built a planning tool that helps a village make decisions using its own data. It tracks each household’s income, expenses and loans, and shows how they are doing financially. It also checks crop risk, records the village’s resources and skills, and tests whether development projects are feasible. Before committing to anything, users can try “what if” changes, like a bigger budget or one more skilled person. The app works in Hindi and Marathi. Built with React, Node.js, Express, SQLite and Electron. We made it run fully on a local machine on purpose, because villages can’t always rely on internet or cloud access. I worked on the React frontend, the documentation and the GitHub repository. The project won 2nd prize at SCITECH VILLEGETHON 2026, organised by NSS, AISSMS College of Engineering, Pune, with the theme “Rural Challenges. Real Solutions.” We built and improved the project using AI-assisted “vibe coding” to help with logic building, debugging and UI design under the time limit. The experience improved my understanding of building tools for real users with limited resources.',
            github: 'https://github.com/harsh-k-117/RuralSaathi.git',
            liveDemo: ''
        },
        {
            id: 4,
            title: 'Travel Recommendation website',
            date: 'July 2026',
            description: 'Built a travel recommendation website using HTML, CSS, and JavaScript. Users can search for countries or cities and view travel recommendations from a JSON dataset, including beaches and temples, with links to Google Maps. Used CSS for layout and styling and JavaScript for search functionality, DOM manipulation, and displaying data from JSON files. Designed the website with a responsive layout and a glassmorphism-inspired interface to create a simple and user-friendly experience.',
            github: 'https://github.com/harsh-k-117/Travel-Recommendations-website.git',
            liveDemo: 'https://harsh-k-117.github.io/Travel-Recommendations-website/'
        },
        {
            id: 5,
            title: 'Fraud Netra | Hackathon Project',
            date: 'February 2026',
            description: 'Built a web-based system to detect possible money muling using transaction data and graph-based analysis. The platform allowed users to upload CSV files, analyze transactions, assign risk scores to accounts, and view connections through interactive network graphs to identify suspicious patterns. We rapidly developed and refined the project using AI-assisted “vibe coding” to help with logic building, debugging, and UI design during the limited hackathon timeframe. The experience improved my understanding of data processing, visualization, and fast-paced team development.',
            github: 'https://github.com/harsh-k-117/RIFT--2026.git',
            liveDemo: ''
        },
        {
            id: 6,
            title: 'Solar Tracking System (Single-axis)',
            date: 'April 2025',
            description: 'Led a team to design and build a solar tracking system that improves panel efficiency by automatically following the sun. Used LDR sensors to detect light intensity and controlled a DC motor through a microcontroller to adjust the panel’s position based on sunlight direction.Managed task distribution, system integration, and testing to ensure smooth operation. The project strengthened my understanding of sensor-based automation, feedback control, and team coordination through hands-on implementation.',
            github: '',
            liveDemo: ''
        },
        {
            id:7,
            title: 'Shape Wizard',
            date: 'December 2024',
            description: 'Built a simple website to calculate the area of 2D shapes and the volume of 3D shapes using HTML, CSS, and JavaScript. Users select a shape, enter values, and receive calculated results through interactive pages.Used CSS for layout and styling and JavaScript for logic and calculations, with AI tools assisting in design formatting and debugging. The project strengthened our understanding of basic web development and front-end structure.',
            github: 'https://github.com/harsh-k-117/Shape-wizard.git',
            liveDemo: ''
        },
        {
            id:8,
            title: 'Geo Survey & Data Collection',
            date: 'March 2024',
            description: 'Conducted a field survey in an assigned area to collect demographic data from local households. Visited homes, asked structured questions about income, education, family size, living conditions, and assets, and recorded responses manually. Organized and grouped the collected data to identify basic trends and patterns.The project strengthened my communication skills and gave me practical experience in real-world data collection and analysis.',
            github: '',
            liveDemo: ''
        },
        {
            id:9,
            title: 'Car Accident Sensing System',
            date: 'August 2020',
            description: 'Led a team to design and build a prototype demonstrating how accident detection and emergency alert systems function in real-world scenarios. Integrated a motion sensor to detect sudden impact and trigger a buzzer-based alert, simulating an emergency response. The project strengthened our understanding of sensor integration and real-time alert mechanisms, and was awarded “Most Innovative Project” at the science exhibition.',
            github: '',
            liveDemo: ''            
        }
    ];

    return (
        <section id="projects">
            <h2>My Projects</h2>

            <div className="projects">
                {projects.map((project) => (
                    <div className="project-card" key={project.id}>
                        <h3>{project.title}</h3>

                        <p>{project.date}</p>

                        <p>{project.description}</p>

                        <div className="project-links">
                            {project.github && ( 
                                <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                                    View on GitHub
                                </a>
                            )}

                            {project.liveDemo && (
                                <a 
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;