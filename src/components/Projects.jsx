import React from 'react';
import {
  Database,
  ExternalLink,
  Gavel,
  Github,
  Layers,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FEATURED_PROJECT } from '../data/profile';

const HIGHLIGHT_ICONS = [
  Gavel,
  Sparkles,
  Database,
  ShieldCheck,
  MessageSquare,
  Layers,
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Featured engineering work.</h2>
          <p className="section-subtitle">
            Built end to end with clean architecture, transactional data integrity,
            and real-time communication.
          </p>
        </header>

        <article className="project-card">
          <div className="project-card__glow" aria-hidden="true" />

          <div className="project-card__header">
            <div className="project-card__title-group">
              <span className="project-badge">
                <Lock size={12} aria-hidden="true" />
                {FEATURED_PROJECT.badge}
              </span>
              <h3 className="project-card__title">
                {FEATURED_PROJECT.title}
              </h3>
              <p className="project-card__subtitle">
                {FEATURED_PROJECT.subtitle}
              </p>
            </div>

            <div className="project-card__cta">
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <Github size={17} aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="project-card__summary">{FEATURED_PROJECT.summary}</p>

          <div className="metrics-strip">
            {FEATURED_PROJECT.metrics.map((metric) => (
              <div key={metric.label} className="metric-item">
                <span className="metric-item__value">{metric.value}</span>
                <span className="metric-item__label">{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="project-highlights">
            {FEATURED_PROJECT.highlights.map((highlight, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
              return (
                <div key={highlight.title} className="highlight-card">
                  <div className="highlight-card__icon" aria-hidden="true">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h4 className="highlight-card__title">{highlight.title}</h4>
                    <p className="highlight-card__desc">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="project-stack">
            {FEATURED_PROJECT.stackGroups.map((group) => (
              <div key={group.label} className="stack-row">
                <span className="stack-row__label">{group.label}</span>
                <div className="tag-list">
                  {group.items.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="stack-row">
              <span className="stack-row__label">Modules</span>
              <div className="tag-list">
                {FEATURED_PROJECT.modules.map((mod) => (
                  <span key={mod} className="tag tag--mono">
                    /{mod}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
