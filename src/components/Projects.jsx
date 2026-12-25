import { useEffect, useState } from 'react';
import Daily from '../assets/projects/the-daily/daily-img.png';
import Portfolio from '../assets/projects/portfolio/portfolio-img.png';
import ReRouteimg from '../assets/projects/reroute/ReRoute-image.jpg';
import ruralSaathiDashboard from '../assets/projects/ruralsaathi/dashboard.png';
import TravelRec from '../assets/projects/travelrec/travel-image.png';
import FraudNetra from '../assets/projects/fraudNetra/Fraud-Netra-image.png';
import SolarImg from '../assets/projects/solar/solar-tracking.jpg';
import ShapeWiz from '../assets/projects/shapewiz/shapes.png';
import GeoSurvey from '../assets/projects/geo-survey/geo-img.png';
import Accident from '../assets/projects/accident-sensing/accident-img.png';

const hiddenProjectImages = [
  FraudNetra,
  SolarImg,
  ShapeWiz,
  GeoSurvey,
  Accident,
];

function ProjectImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      className={loaded ? 'is-loaded' : ''}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable="false"
      onLoad={() => setLoaded(true)}
    />
  );
}

function ProjectDescription({ description, projectTitle, projectId }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="project-description">
      <p
        id={`project-description-${projectId}`}
        className={`project-description-text ${
          expanded ? 'is-expanded' : 'is-collapsed'
        }`}
      >
        {description}
      </p>

      <button
        type="button"
        className="project-description-toggle"
        aria-expanded={expanded}
        aria-controls={`project-description-${projectId}`}
        aria-label={`${expanded ? 'Collapse' : 'Expand'} description for ${projectTitle}`}
        onClick={() => setExpanded((current) => !current)}
      >
        <span>{expanded ? 'View less' : 'View more'}</span>
        <span aria-hidden="true">{expanded ? '↑' : '↓'}</span>
      </button>
    </div>
  );
}

function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  // Featured-card links can point to projects hidden behind "View More".
  // Expand the list first, then scroll to the corresponding project card.
  const handleFeaturedProjectClick = (event, projectId) => {
    event.preventDefault();
    setShowAllProjects(true);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const projectCard = document.getElementById(`project-${projectId}`);
        if (!projectCard) return;

        window.history.replaceState(null, '', `#project-${projectId}`);
        projectCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const handleProjectsToggle = (event) => {
    if (!showAllProjects) {
      setShowAllProjects(true);
      return;
    }

    setShowAllProjects(false);

    const toggleButton = event.currentTarget;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (window.location.hash.startsWith('#project-')) {
          window.history.replaceState(null, '', '#projects');
        }

        toggleButton.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    });
  };

  useEffect(() => {
    hiddenProjectImages.forEach((source) => {
      const image = new Image();
      image.decoding = 'async';
      image.src = source;
    });
  }, []);

  // Project data stays component-local so cards, links, and expand/collapse behavior share one source.
  const projects = [

    {
      id: 1,
      title: 'Daily Habit Tracker',
      category: 'Vibe Coding · Backend Integration',
      date: 'December 2026',
      description:
        'Daily is an open source habit tracker with streaks, a focus timer, weekly reviews and detailed analytics.',
      sdescription: ' A Vibe coding project with backend integration. The Daily is an open source habit tracker with streaks, a focus timer, weekly reviews and detailed analytics. In development...',
      technologies: ['Claude code', 'Google Firebase'],
      github: 'https://github.com/harsh-k-117/The-daily.git',
      liveDemo: 'https://harsh-k-117.github.io/The-daily/',
      image: Daily,
      imageAlt: 'Daily habit tracker',
      featured: true
    },

    {
      id: 2,
      title: 'Personal Portfolio Website',
      category: 'Web Development',
      date: 'December 2026',
      description:
        'My personal portfolio, built with React and Vite, with an AI assistant that answers questions about my work.',
      technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
      github: 'https://github.com/harsh-k-117/Personal-portfolio-website.git',
      liveDemo: 'https://harsh-k-117.github.io/Personal-portfolio-website/',
      image: Portfolio,
      imageAlt: 'Portfolio website',
      featured: false
    },

    {
      id: 3,
      title: 'ReRoute',
      category: 'Hackathon Project · Vortexa 3.0',
      date: 'October 2026',
      description:
        'Built a delivery planning system that assigns deliveries to vehicles while respecting capacity and time windows. When disruptions occur, such as road closures, vehicle breakdowns or urgent deliveries, the system replans from the current state while preserving completed stops. Features route maps, vehicle timelines, delivery status tracking and a simulation clock. Developed a Python and FastAPI planning engine with an independent plan validator, alongside a React dashboard. Improved my understanding of route optimisation, validation and rapid team-based development during a 12-hour hackathon.',
      technologies: ['Python', 'FastAPI', 'React', 'AI-assisted coding'],
      github: 'https://github.com/harsh-k-117/ReRoute.git',
      image: ReRouteimg,
      imageAlt: 'Screenshot of ReRoute',
      pdf: '/certificates/vortexa.pdf',
      featured: false
    },

    {
      id: 4,
      title: 'RuralSaathi',
      category: 'Hackathon Project · 2nd Prize',
      date: 'September 2026',
      description:
        'Our team built a planning tool that helps villages make informed development decisions using local data. Tracks household finances, crop risks, village resources and skills, and evaluates the feasibility of development projects. Includes scenario testing and support for Hindi and Marathi. Developed as an offline-first desktop application to support areas with limited internet connectivity. I Contributed to the React frontend, documentation and GitHub repository. Won 2nd Prize at SCITECH VILLEGETHON 2026, organised by NSS, AISSMS College of Engineering, Pune.',
      sdescription: 'An offline-first village development planning tool with scenario testing and Hindi and Marathi support, winner of 2nd Prize at SCITECH VILLEGETHON URJA 2026.',
      technologies: ['Express.js', 'SQLite', 'Electron', 'Vibe Coding', 'React'],
      github: 'https://github.com/harsh-k-117/RuralSaathi.git',
      image: ruralSaathiDashboard,
      imageAlt: 'Screenshot of the RuralSaathi',
      pdf: '/certificates/sci-tech.pdf',
      featured: true
    },

    {
      id: 5,
      title: 'Travel Recommendation Website',
      category: 'Web Development',
      date: 'July 2026',
      description:
        'Built a travel recommendation website where users can search for countries or cities and explore recommendations from a JSON dataset, including beaches and temples. Integrated Google Maps links and implemented search functionality, DOM manipulation and dynamic data rendering. Designed a responsive interface with a glassmorphism-inspired visual style.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'JSON'],
      github: 'https://github.com/harsh-k-117/Travel-Recommendations-website.git',
      liveDemo: 'https://harsh-k-117.github.io/Travel-Recommendations-website/',
      image: TravelRec,
      imageAlt: 'Travel recommendations',
      featured: false
    },

    {
      id: 6,
      title: 'Fraud Netra',
      category: 'Hackathon Project · PW RIFT',
      date: 'February 2026',
      description:
        'Built a web-based system to detect possible money muling using transaction data and graph-based analysis. Supports CSV uploads, transaction analysis, account risk scoring and interactive network graphs to identify suspicious patterns. Developed collaboratively using AI-assisted tools during a time-constrained hackathon.',
      sdescription: 'Spot money mules in CSV logs. A small hackathon web app that uses risk scores and network graphs to flag suspicious patterns, built with AI-assisted tools.',
      technologies: ['Python', 'Data Analysis', 'AI-Assisted coding', 'Visualisation'],
      github: 'https://github.com/harsh-k-117/RIFT--2026.git',
      liveDemo: 'https://rift2026-fraud-netra-dun.vercel.app/',
      image: FraudNetra,
      imageAlt: 'Screenshot of Fraud Netra',
      pdf: '/certificates/fraud-netra.pdf',
      featured: true
    },

    {
      id: 7,
      title: 'Solar Tracking System',
      category: 'Hardware Project',
      date: 'April 2025',
      description:
        'Led a team to design and build a single-axis solar tracking system that adjusts panel orientation according to sunlight. Used LDR sensors to detect light intensity and controlled a DC motor through a microcontroller. Managed task distribution, system integration and testing, gaining practical experience in sensor-based automation and feedback control.',
      technologies: ['LDR Sensors', 'DC Motor', 'Microcontroller'],
      image: SolarImg,
      imageAlt: 'Solar tracking system',
      featured: false
    },

    {
      id: 8,
      title: 'Shape Wizard',
      category: 'Web Development',
      date: 'December 2024',
      description:
        'Built an interactive website for calculating the area of 2D shapes and volume of 3D objects. Users select a shape, enter dimensions and receive calculated results. Developed the interface using HTML and CSS, with JavaScript handling calculations and interactions.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/harsh-k-117/Shape-wizard.git',
      liveDemo: 'https://harsh-k-117.github.io/Shape-wizard/',
      image: ShapeWiz,
      imageAlt: 'Shape Wizard',
      featured: false
    },

    {
      id: 9,
      title: 'Geo Survey & Data Collection',
      category: 'Field Project',
      date: 'March 2024',
      description:
        'Conducted a demographic field survey by collecting household information related to income, education, family size, living conditions and assets. Organised and categorised the collected data to identify basic trends and patterns. Gained practical experience in field research, communication and data organisation.',
      technologies: ['Field Research', 'Data Collection', 'Documentation'],
      image: GeoSurvey,
      imageAlt: 'Geo Survey',
      featured: false
    },

    {
      id: 10,
      title: 'Car Accident Sensing System',
      category: 'Hardware Project',
      date: 'August 2020',
      description:
        'Led a team to develop a prototype demonstrating accident detection and emergency alert mechanisms. Integrated a motion sensor to detect sudden impacts and trigger a buzzer-based alert. Recognised with the Most Innovative Project award at a science exhibition.',
      technologies: ['Motion Sensor', 'Electronics', 'Alert Systems'],
      image: Accident,
      imageAlt: 'Accident sensing system',
      featured: false
    }
  ];

  return (

    <section id="projects" className="projects-section">

      <section className="featured-section" id="featured">
        <p className="section-eyebrow">05 / SELECTED WORK</p>
        <h2>Featured <span className="title-accent">Projects.</span></h2>

        <div className="featured-projects">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <article className="featured-card" key={project.title}>
                <p className="project-meta">{project.category}</p>
                <h3>{project.title}</h3>

                <p>{project.sdescription}</p>

                <a
                  href={`#project-${project.id}`}
                  onClick={(event) => handleFeaturedProjectClick(event, project.id)}
                >
                  View more ↗
                </a>
              </article>
            ))}
        </div>
      </section>

      <div className="projects-work">
        <p className="section-eyebrow">06 / MY WORK SO FAR</p>

        <h2>Things I've <span className="title-accent">Built.</span></h2>

        <p className="projects-intro">
          A collection of projects, experiments and ideas I've worked on along the way.<br />
          Basically, me to Claude: do this project, and make no mistakes.
        </p>

        <div className="projects">
          {(showAllProjects ? projects : projects.slice(0, 5)).map((project) => (
            <article
              className={`project-card ${project.featured ? 'featured' : ''}`}
              id={`project-${project.id}`}
              key={project.id}
            >
              <div className="project-content">
                <div className="project-meta">
                  <span>{project.date} </span>
                  <span>| {project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <ProjectDescription
                  description={project.description}
                  projectTitle={project.title}
                  projectId={project.id}
                />

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      View on Github ↗
                    </a>
                  )}

                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                      Live Demo ↗
                    </a>
                  )}

                  {project.pdf && (
                    <a href={project.pdf} target="_blank" rel="noopener noreferrer">
                      Certificate ↗
                    </a>
                  )}
                </div>
              </div>

              {project.image && (
                <figure className="project-image">
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                  />
                </figure>
              )}
            </article>
          ))}
        </div>

        {projects.length > 5 && (
          <button
            type="button"
            className="projects-toggle"
            onClick={handleProjectsToggle}
          >
            {showAllProjects ? 'View Less' : 'View More'}
            <span aria-hidden="true">{showAllProjects ? '↑' : '↓'}</span>
          </button>
        )}
      </div>

    </section>
  );
}

export default Projects;