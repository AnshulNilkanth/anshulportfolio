import React from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Contact() {
  return (
    <section id="contact" className="section section--contact">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-intro">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Let’s build something meaningful.</h2>
            <p className="contact-intro__text">
              I am actively looking for entry-level Software Developer, Java
              Backend, and Full-Stack opportunities. Feel free to reach out on
              LinkedIn, explore my code on GitHub, call, or send an email to
              connect.
            </p>
            <p className="contact-intro__location">
              <MapPin size={16} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <div className="contact-cards">
            <a href={`mailto:${PROFILE.email}`} className="contact-card">
              <span className="contact-card__icon" aria-hidden="true">
                <Mail size={20} />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__label">Email</span>
                <span className="contact-card__value">{PROFILE.email}</span>
              </span>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </a>

            <a href={PROFILE.phoneHref} className="contact-card">
              <span className="contact-card__icon" aria-hidden="true">
                <Phone size={20} />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__label">Phone</span>
                <span className="contact-card__value">{PROFILE.phone}</span>
              </span>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-card__icon" aria-hidden="true">
                <Linkedin size={20} />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__label">LinkedIn</span>
                <span className="contact-card__value">
                  {PROFILE.linkedinLabel}
                </span>
              </span>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-card__icon" aria-hidden="true">
                <Github size={20} />
              </span>
              <span className="contact-card__body">
                <span className="contact-card__label">GitHub</span>
                <span className="contact-card__value">
                  github.com/AnshulNilkanth
                </span>
              </span>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
