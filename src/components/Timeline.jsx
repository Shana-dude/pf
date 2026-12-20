import React from 'react';
import { EXPERIENCE_TIMELINE } from '../data/portfolio.js';
import ScrollReveal from './ScrollReveal.jsx';

export default function Timeline() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <ScrollReveal className="section-header">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" aria-hidden="true" />
              04 / Experience &amp; Achievements
            </span>
            <h2 className="section-title">
              Milestones, leadership, and recognitions.
            </h2>
          </div>
          <p className="section-subtitle">
            Highlights from ambassador programs, competitions, and collaborative events.
          </p>
        </ScrollReveal>

        <div className="timeline">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <ScrollReveal
              key={item.id}
              className="timeline-item"
              delay={index * 80}
            >
              <div className="timeline-period">{item.period}</div>

              <div className="timeline-rail" aria-hidden="true">
                <span className="timeline-dot" />
                {index !== EXPERIENCE_TIMELINE.length - 1 && (
                  <span className="timeline-line" />
                )}
              </div>

              <div className="timeline-card">
                <div className="timeline-card-head">
                  <div>
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-role">{item.role}</p>
                  </div>
                  <span className="timeline-tag">{item.tag}</span>
                </div>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
