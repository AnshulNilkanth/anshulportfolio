import React from 'react';
import { GraduationCap, Languages, Trophy } from 'lucide-react';
import { ABOUT, ACHIEVEMENTS, EDUCATION, PROFILE } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            Engineering reliable software, from API to interface.
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            {ABOUT.paragraphs.map((text, index) => (
              <p key={index} className="about-copy__text">
                {text}
              </p>
            ))}

            <div className="pillar-grid">
              {ABOUT.pillars.map((pillar) => (
                <article key={pillar.title} className="pillar-card">
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              ))}
            </div>

            <div className="about-extras">
              <div className="extra-card">
                <div className="extra-card__head">
                  <Trophy size={16} aria-hidden="true" />
                  <h3>Achievements</h3>
                </div>
                <ul className="extra-list">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong> — {item.detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="extra-card">
                <div className="extra-card__head">
                  <Languages size={16} aria-hidden="true" />
                  <h3>Languages</h3>
                </div>
                <div className="tag-list">
                  {PROFILE.languages.map((lang) => (
                    <span key={lang} className="tag tag--skill">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="education-panel">
            <div className="education-panel__header">
              <GraduationCap size={19} aria-hidden="true" />
              <h3 className="education-panel__title">Education</h3>
            </div>

            <ol className="timeline">
              {EDUCATION.map((item) => (
                <li key={`${item.degree}-${item.year}`} className="timeline__item">
                  <span className="timeline__node" aria-hidden="true">
                    <GraduationCap size={14} />
                  </span>
                  <div className="timeline__card">
                    <div className="timeline__top">
                      <span className="timeline__year">{item.year}</span>
                      <span className="timeline__score">
                        {item.score}
                        {item.result ? ` · ${item.result}` : ''}
                      </span>
                    </div>
                    <h4 className="timeline__degree">{item.degree}</h4>
                    <p className="timeline__school">{item.institution}</p>
                    {item.board && (
                      <p className="timeline__board">{item.board}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
