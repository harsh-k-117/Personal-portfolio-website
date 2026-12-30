import { useEffect, useRef, useState } from 'react';
import FluidBackground from './components/FluidBackground';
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
import { smoothScrollTo } from './utils/smoothScroll';

import './App.css';

function App() {

  // Scroll progress is shared with the fixed ruler without triggering layout work.
  const [scrollProgress, setScrollProgress] = useState(0);
  const railTrackRef = useRef(null);
  const isDraggingRailRef = useRef(false);
  const previousScrollBehaviorRef = useRef('');

  const scrollToRailProgress = (progress, behavior = 'auto') => {
    const clampedProgress = Math.max(0, Math.min(100, progress));
    const scrollRange =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    setScrollProgress(clampedProgress);
    const targetScroll = (scrollRange * clampedProgress) / 100;

    if (behavior === 'instant' || isDraggingRailRef.current) {
      document.documentElement.scrollTop = targetScroll;
      document.body.scrollTop = targetScroll;
      return;
    }

    if (behavior === 'smooth') {
      smoothScrollTo(targetScroll);
      return;
    }

    window.scrollTo({ top: targetScroll, behavior });
  };

  const scrollRailFromPointer = (event) => {
    const track = railTrackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const progress = ((event.clientY - rect.top) / rect.height) * 100;
    const clampedProgress = Math.max(0, Math.min(100, progress));

    track.style.setProperty('--scroll-progress', `${clampedProgress}%`);
    scrollToRailProgress(progress);
  };

  const handleRailPointerDown = (event) => {
    if (event.button !== 0) return;

    isDraggingRailRef.current = true;
    previousScrollBehaviorRef.current = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
    scrollRailFromPointer(event);
  };

  const handleRailPointerMove = (event) => {
    if (!isDraggingRailRef.current) return;
    scrollRailFromPointer(event);
  };

  const handleRailPointerUp = (event) => {
    if (!isDraggingRailRef.current) return;

    isDraggingRailRef.current = false;
    document.documentElement.style.scrollBehavior =
      previousScrollBehaviorRef.current;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleRailKeyDown = (event) => {
    let nextProgress = scrollProgress;

    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextProgress -= event.shiftKey ? 10 : 2;
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextProgress += event.shiftKey ? 10 : 2;
    } else if (event.key === 'PageUp') {
      nextProgress -= 10;
    } else if (event.key === 'PageDown') {
      nextProgress += 10;
    } else if (event.key === 'Home') {
      nextProgress = 0;
    } else if (event.key === 'End') {
      nextProgress = 100;
    } else {
      return;
    }

    event.preventDefault();
    scrollToRailProgress(nextProgress, 'smooth');
  };

  useEffect(() => {
    let animationFrame = 0;

    const updateProgress = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        const scrollRange =
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight;

        const progress = scrollRange > 0
          ? (window.scrollY / scrollRange) * 100
          : 0;

        setScrollProgress(progress);
        animationFrame = 0;
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    
    <>

    <aside className="scroll-rail" aria-label="Page scroll ruler">
      <div
        ref={railTrackRef}
        className="scroll-rail-track"
        role="slider"
        tabIndex={0}
        aria-label="Scroll position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuetext={`${Math.round(scrollProgress)} percent`}
        style={{ '--scroll-progress': `${scrollProgress}%` }}
        onPointerDown={handleRailPointerDown}
        onPointerMove={handleRailPointerMove}
        onPointerUp={handleRailPointerUp}
        onPointerCancel={handleRailPointerUp}
        onKeyDown={handleRailKeyDown}
      >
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
    
    <FluidBackground />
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