import { useEffect, useState } from 'react';
import HeroDotGrid from './components/HeroDotGrid';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AskAI from './components/AskAI';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Background from './components/Background';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './App.css';

function App() {

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollRange =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = scrollRange > 0
        ? (window.scrollY / scrollRange) * 100
        : 0;

      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress);

    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    
    <>

    <aside className="scroll-rail" aria-hidden="true">
      <div className="scroll-rail-track" style={{ '--scroll-progress': `${scrollProgress}%` }}>
        <span
          className="scroll-rail-marker"
          style={{ top: `${scrollProgress}%` }}
        />

        {Array.from({ length: 101 }, (_, index) => (
          <span
            key={index}
            className={`scroll-rail-tick ${
              index % 10 === 0 ? 'is-major' : ''
            }`}
            style={{ top: `${index}%` }}
          >
            {index % 10 === 0 && (
              <span className="scroll-rail-number">
                {String(index).padStart(2, '0')}
              </span>
            )}
          </span>
        ))}
      </div>
    </aside>
    
    <HeroDotGrid />
    <Navbar />
    <main className="app-content">
      <Hero />
      <AskAI />
      <About />
      <Skills />
      <Projects />
      <Background />
      <Hobbies />
      <Contact />
      <Footer />
    </main>
    </>
  );
}

export default App;