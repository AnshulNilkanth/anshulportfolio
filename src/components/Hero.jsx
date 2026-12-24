import React from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero({ onResumeClick }) {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content reveal">
          <div className="status-pill">
            <span className="status-pill__dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero__title">
            Building useful things with{' '}
            <span className="text-gradient">code.</span>
          </h1>

          <p className="hero__role">
            {PROFILE.role}
            <span className="hero__sep" aria-hidden="true">
              •
            </span>
            {PROFILE.subRoles[0]}
            <span className="hero__sep" aria-hidden="true">
              •
            </span>
            {PROFILE.subRoles[1]}
          </p>

          <p className="hero__description">{PROFILE.heroIntro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="btn btn--secondary"
              onClick={(event) => {
                event.preventDefault();
                onResumeClick();
              }}
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__socials" aria-label="Social links">
              <a
                href={PROFILE.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
              >
                <Github size={19} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={19} />
              </a>
            </div>
            <span className="hero__location">
              <MapPin size={15} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        <aside
          className="hero__visual reveal reveal--delay"
          aria-label="Developer profile card"
        >
          <div className="hero-profile-card">
            <div className="avatar-ring">
              <img
                src={PROFILE.avatar}
                alt={`${PROFILE.name} profile avatar`}
                className="avatar-ring__img"
                width="200"
                height="200"
              />
            </div>
            <div className="hero-profile-card__info">
              <p className="hero-profile-card__name">{PROFILE.name}</p>
              <p className="hero-profile-card__role">{PROFILE.role}</p>
              <p className="hero-profile-card__location">
                <MapPin size={14} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>
            </div>
            <div className="hero-profile-card__pills">
              <span className="hero-profile-card__pill">PG-DAC ’26</span>
              <span className="hero-profile-card__pill">B.Tech IT ’25</span>
              <span className="hero-profile-card__pill">Open to Work</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
