import React from 'react';
import { CERTIFICATIONS, CODING_PROFILES, EDUCATION } from '../data/portfolio.js';
import {
  AwsCertifiedSeal,
  AwsIssuerBadge,
  IconArrowUpRight,
  IconAward,
  IconGraduationCap,
  IconTerminal,
  NptelIssuerBadge,
} from './Icons.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="container">
        <ScrollReveal className="section-header">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" aria-hidden="true" />
              05 / Credentials
            </span>
            <h2 className="section-title">
              Education, certifications, and coding profiles.
            </h2>
          </div>
          <p className="section-subtitle">
            Academic foundation, structured learning credentials, and ongoing competitive
            programming practice.
          </p>
        </ScrollReveal>

        <ScrollReveal className="credential-panel education-panel" delay={40}>
          <div className="credential-panel-head">
            <div className="skill-icon-box">
              <IconGraduationCap width={18} height={18} />
            </div>
            <h3 className="credential-panel-title">Education</h3>
          </div>

          <div className="education-list">
            {EDUCATION.map((item) => (
              <div key={item.id} className="education-item">
                <div className="education-head">
                  <span className="education-degree">{item.degree}</span>
                  <span className="education-period">{item.period}</span>
                </div>
                <p className="education-school">{item.institution}</p>
                <span className="education-score">{item.score}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="certifications-showcase" delay={90}>
          <div className="credential-panel-head">
            <div className="skill-icon-box">
              <IconAward width={18} height={18} />
            </div>
            <div>
              <h3 className="credential-panel-title">Certifications</h3>
              <p className="cert-section-note">
                Earned professional credentials and upcoming certification goals.
              </p>
            </div>
          </div>

          <div className="cert-cards-grid">
            {CERTIFICATIONS.map((cert) => {
              const isCertified = cert.variant === 'certified';
              const isInProgress = cert.variant === 'in-progress';

              return (
                <article
                  key={cert.id}
                  className={`cert-card cert-card--${cert.variant}`}
                >
                  <div className="cert-card-top">
                    {cert.issuerKey === 'aws' ? (
                      <AwsIssuerBadge earned={!isInProgress} />
                    ) : (
                      <NptelIssuerBadge />
                    )}

                    <span className={`cert-status-pill cert-status-pill--${cert.variant}`}>
                      <span className="cert-status-indicator" aria-hidden="true" />
                      {cert.status}
                    </span>
                  </div>

                  <span className="cert-category">{cert.category}</span>
                  <h4 className="cert-card-title">{cert.title}</h4>
                  <p className="cert-card-issuer">{cert.issuer}</p>

                  {isCertified && (
                    <div className="cert-seal-wrap">
                      <AwsCertifiedSeal />
                    </div>
                  )}

                  <div className="cert-card-footer">
                    <span className="cert-footer-note">{cert.statusNote}</span>
                    <div className="cert-footer-meta">
                      <span className="cert-footer-label">{cert.periodLabel}</span>
                      <span className="cert-footer-value">{cert.periodValue}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal className="coding-profiles-wrap" delay={140}>
          <div className="coding-profiles-head">
            <div className="coding-profiles-label-row">
              <IconTerminal width={16} height={16} />
              <span className="project-block-label" style={{ margin: 0 }}>
                Coding Profiles
              </span>
            </div>
          </div>

          <div className="coding-profiles-grid">
            {CODING_PROFILES.map((profile) => {
              const hasUrl = Boolean(profile.url && /^https?:\/\//i.test(profile.url));
              const content = (
                <>
                  <div className="coding-card-top">
                    <span className="coding-platform">{profile.platform}</span>
                    {hasUrl && (
                      <IconArrowUpRight width={14} height={14} className="contact-tile-arrow" />
                    )}
                  </div>
                  <span className="coding-stat">{profile.stat}</span>
                  <span className="coding-detail">{profile.detail}</span>
                </>
              );

              return hasUrl ? (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="coding-card is-link"
                >
                  {content}
                </a>
              ) : (
                <div key={profile.id} className="coding-card">
                  {content}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
