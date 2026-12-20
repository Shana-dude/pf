import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio.js';
import { CategoryIcon } from './Icons.jsx';
import { SkillIcon } from './SkillIcons.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <ScrollReveal className="section-header">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" aria-hidden="true" />
              02 / Technical Skills
            </span>
            <h2 className="section-title">
              Tools, languages, and areas of experience.
            </h2>
          </div>
          <p className="section-subtitle">
            Technologies and engineering concepts I have worked with across academic
            coursework, personal builds, and cloud deployment workflows.
          </p>
        </ScrollReveal>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => (
            <ScrollReveal
              key={category.id}
              className="skill-card"
              delay={Math.min(index * 45, 270)}
            >
              <div className="skill-card-head">
                <div className="skill-icon-box">
                  <CategoryIcon name={category.icon} width={18} height={18} />
                </div>
                <span className="skill-card-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="skill-card-title">{category.title}</h3>
              <p className="skill-card-desc">{category.description}</p>

              <ul className="skill-pill-list" aria-label={`${category.title} skills`}>
                {category.items.map((item) => (
                  <li key={item} className="skill-item" aria-label={item} title={item}>
                    <SkillIcon skill={item} />
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
