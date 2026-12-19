import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig, useScroll, motion } from 'framer-motion';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Deliverables from './components/Deliverables';
import Process from './components/Process';
import CaseStudies from './components/CaseStudies';
import ProductFilm from './components/ProductFilm';
import AppCatalogue from './components/AppCatalogue';
import TechStack from './components/TechStack';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import useReveal from './hooks/useReveal';
import { services } from './services';
import { applyTheme } from './theme';
import { finishSplash } from './splash';

function linkedService() {
  return services.find(({ type }) => window.location.hash === '#service-' + type)?.type;
}

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const [paused, setPaused] = useState(false);
  const [service, setService] = useState('');
  const [expanded, setExpanded] = useState(() => ({
    type: linkedService() ?? services[0].type,
    animate: false,
  }));
  const [brief, setBrief] = useState('');
  const { scrollYProgress } = useScroll();
  useReveal();

  function togglePause() {
    setPaused((prev) => !prev);
  }

  function prepareBrief(type, message) {
    setService(type);
    setBrief(message);
  }

  function exploreService(event, type) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Settle the accordion before the browser measures the anchor destination.
    flushSync(() => setExpanded({ type, animate: false }));
  }

  useLayoutEffect(() => {
    function followService() {
      const type = linkedService();
      if (type) setExpanded((prev) => prev.type === type ? prev : { type, animate: false });
    }
    window.addEventListener('hashchange', followService);
    return () => window.removeEventListener('hashchange', followService);
  }, []);

  useLayoutEffect(finishSplash, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setTheme(next);
  }

  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || target.id === 'home') return;
    // A fresh visit can resolve the fragment before React has rendered the sections.
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
      <div className="app" data-paused={paused}>
        <a className="skip-link" href="#services">
          Skip to services
        </a>
        <Navbar
          onExplore={exploreService}
          paused={paused}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <motion.div className="page-progress" style={{ scaleX: scrollYProgress }} />
        <main>
          <Hero
            paused={paused}
            onExplore={exploreService}
            togglePause={togglePause}
          />
          <Stats />
          <Services
            selected={expanded.type}
            animate={expanded.animate}
            setSelected={(type) => setExpanded({ type, animate: true })}
            onChoose={setService}
          />
          <ProductFilm onBrief={prepareBrief} />
          <AppCatalogue onBrief={prepareBrief} />
          <CaseStudies />
          <TechStack />
          <About />
          <Deliverables onBuild={prepareBrief} />
          <Process />
          <FAQ />
          <Contact service={service} onChoose={setService} brief={brief} setBrief={setBrief} />
        </main>
        <Footer paused={paused} togglePause={togglePause} />
      </div>
    </MotionConfig>
  );
}

export default App;
