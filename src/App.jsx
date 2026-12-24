import React, { useCallback, useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { downloadResume } from './utils/resume.js';

export default function App() {
  const [notice, setNotice] = useState(null);

  const handleResumeClick = useCallback(() => {
    downloadResume(() => {
      setNotice(
        'Resume PDF not found yet. Drop your file at public/resume/Anshul_Nilkanth_Resume.pdf to enable direct downloads.'
      );
    });
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 6500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <div className="page-shell">
      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar onResumeClick={handleResumeClick} />

      <main id="main-content">
        <Hero onResumeClick={handleResumeClick} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <AlertCircle size={18} className="toast__icon" aria-hidden="true" />
          <span className="toast__text">{notice}</span>
          <button
            type="button"
            className="toast__close"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
