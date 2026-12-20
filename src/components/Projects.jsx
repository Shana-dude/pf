import React from 'react';
import { PROJECTS } from '../data/portfolio.js';
import { IconArrowUpRight, IconGitHub } from './Icons.jsx';
import ProjectArt from './ProjectArt.jsx';
import ScrollReveal from './ScrollReveal.jsx';

function isValidUrl(url) {
  return Boolean(url && typeof url === 'string' && /^https?:\/\//i.test(url.trim()));
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <ScrollReveal className="section-header">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" aria-hidden="true" />
              03 / Featured Projects
            </span>
            <h2 className="section-title">
              Selected builds across AI, full-stack, and MLOps.
            </h2>
          </div>
        </ScrollReveal>

        <div className="projects-editorial-grid">
          {PROJECTS.map((project, index) => {
            const hasGitHub = isValidUrl(project.githubUrl);
            const hasLive = isValidUrl(project.liveUrl);

            return (
              <ScrollReveal
                key={project.id}
                as="article"
                className={`project-card ${
                  project.featured ? 'project-card--wide' : 'project-card--compact'
                } ${project.surfaceClass}`}
                delay={index * 60}
              >
                <div className="project-visual-pane">
                  <ProjectArt visualKey={project.visualKey} />
                </div>

                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-index">{project.index}</span>
                    <span className="project-meta-sep" aria-hidden="true" />
                    <span className="project-category">{project.category}</span>
                  </div>

                  <h3 className="project-title">
                    {project.title}
                  </h3>
                  <p className="project-subtitle">{project.subtitle}</p>

                  <p className="project-description">{project.description}</p>

                  <div className="project-highlights-wrap">
                    <span className="project-block-label">Highlights</span>
                    <ul className="project-highlights">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {hasGitHub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <IconGitHub width={15} height={15} />
                        GitHub
                      </a>
                    ) : (
                      <span
                        className="btn btn-muted btn-sm"
                        title="Add githubUrl in src/data/portfolio.js to activate this link"
                      >
                        <IconGitHub width={15} height={15} />
                        GitHub Link Soon
                      </span>
                    )}

                    {hasLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-accent-outline btn-sm"
                      >
                        Live Demo
                        <IconArrowUpRight width={15} height={15} />
                      </a>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
