import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onResumeClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${
        menuOpen ? 'navbar--menu-open' : ''
      }`}
    >
      <div className="container navbar__inner">
        <a href="#top" className="brand" aria-label={`${PROFILE.name} — Home`}>
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="brand__avatar"
            width="36"
            height="36"
          />
          <span className="brand__name">{PROFILE.name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeId === link.href.slice(1) ? 'nav-link--active' : ''}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="btn btn--resume"
            onClick={(event) => {
              event.preventDefault();
              onResumeClick();
            }}
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`nav-mobile ${menuOpen ? 'nav-mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container nav-mobile__inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-mobile__link ${
                activeId === link.href.slice(1) ? 'nav-mobile__link--active' : ''
              }`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="btn btn--primary nav-mobile__resume"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              onResumeClick();
            }}
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}
