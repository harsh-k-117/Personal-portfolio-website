import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AskAI from './components/AskAI';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Background from './components/Background';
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
      <span className="scroll-rail-label">SCROLL</span>

      <div className="scroll-rail-track">
        <div
          className="scroll-rail-progress"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>
    </aside>

    <Navbar />
    <Hero />
    <AskAI />
    <About />
    <Skills />
    <Projects />
    <Background />
    <Contact />
    <Footer />
    </>
  );
}

export default App;