import React from 'react';
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/profile';

const CATEGORY_ICONS = {
  programming: Code2,
  backend: Server,
  frontend: Layout,
  database: Database,
  tools: Wrench,
  concepts: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Tools and foundations I work with.</h2>
          <p className="section-subtitle">
            Organized across languages, frameworks, persistence, tooling, and
            architecture concepts.
          </p>
        </header>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card__head">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className="skill-card__title">{category.title}</h3>
                </div>
                <p className="skill-card__desc">{category.description}</p>
                <ul className="tag-list" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill} className="tag tag--skill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
