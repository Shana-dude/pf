import React from 'react';
import { ABOUT } from '../data/portfolio.js';
import ScrollReveal from './ScrollReveal.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <ScrollReveal className="section-header">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" aria-hidden="true" />
              01 / About Me
            </span>
            <h2 className="section-title">
              Building practical systems grounded in engineering fundamentals.
            </h2>
          </div>
          <p className="section-subtitle">
            Combining coursework in Artificial Intelligence and Data Science with hands-on
            software development, cloud deployment, and consistent problem solving.
          </p>
        </ScrollReveal>

        <div className="about-grid">
          <ScrollReveal className="about-copy" delay={60}>
            {ABOUT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? 'about-lead' : 'about-paragraph'}
              >
                {paragraph}
              </p>
            ))}
          </ScrollReveal>

          <ScrollReveal className="about-stats-grid" delay={140}>
            {ABOUT.stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
                <span className="stat-meta">{stat.meta}</span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
