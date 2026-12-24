import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="brand__avatar brand__avatar--sm"
            width="32"
            height="32"
          />
          <div>
            <p className="footer__name">{PROFILE.name}</p>
            <p className="footer__meta">
              © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Vite.
            </p>
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer__actions">
          <a
            href={PROFILE.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn icon-btn--sm"
            aria-label="GitHub profile"
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn icon-btn--sm"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={17} />
          </a>
          <a
            href="#top"
            className="icon-btn icon-btn--sm"
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
