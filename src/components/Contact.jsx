import React, { useState } from 'react';
import { PROFILE } from '../data/portfolio.js';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconPhone,
} from './Icons.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(PROFILE.social.email && PROFILE.social.email.includes('@'));
  const hasPhone = Boolean(PROFILE.social.phone && PROFILE.social.phone.trim());
  const hasLinkedIn = Boolean(
    PROFILE.social.linkedin && PROFILE.social.linkedin.startsWith('http')
  );
  const hasGitHub = Boolean(PROFILE.social.github && PROFILE.social.github.startsWith('http'));

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(PROFILE.social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <ScrollReveal className="contact-panel">
          <div className="contact-left">
            <span className="section-kicker">
              <span className="section-kicker-dot" aria-hidden="true" />
              06 / Contact
            </span>
            <h2 className="contact-title">
              Open to internships, collaborations, and meaningful engineering problems.
            </h2>
            <p className="contact-copy">
              Whether it is an AI/ML internship, cloud and MLOps opportunity, or a software
              engineering collaboration, I would be glad to connect.
            </p>
            <div className="contact-location">
              <IconMapPin width={15} height={15} />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.institution}</span>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-card">
              <span className="contact-card-label">Direct Email</span>
              {hasEmail ? (
                <div className="contact-email-row">
                  <a href={`mailto:${PROFILE.social.email}`} className="contact-email-link">
                    <IconMail width={17} height={17} />
                    <span>{PROFILE.social.email}</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <IconCheck width={14} height={14} /> : <IconCopy width={14} height={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ) : (
                <p className="contact-placeholder">
                  Configure <code>social.email</code> in <code>src/data/portfolio.js</code> to
                  enable direct email and one-click copy.
                </p>
              )}

              {hasPhone && (
                <a
                  href={`tel:${PROFILE.social.phone.replace(/\s+/g, '')}`}
                  className="contact-phone-row"
                >
                  <IconPhone width={15} height={15} />
                  <span>{PROFILE.social.phone}</span>
                </a>
              )}

              <div className="contact-links-divider" />

              <span className="contact-card-label">Social Profiles</span>
              <div className="contact-social-grid">
                {hasLinkedIn ? (
                  <a
                    href={PROFILE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-tile"
                  >
                    <IconLinkedIn width={17} height={17} />
                    <span>LinkedIn</span>
                    <IconArrowUpRight width={15} height={15} className="contact-tile-arrow" />
                  </a>
                ) : (
                  <div className="contact-social-tile is-unconfigured">
                    <IconLinkedIn width={17} height={17} />
                    <span>LinkedIn (Add URL)</span>
                  </div>
                )}

                {hasGitHub ? (
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-tile"
                  >
                    <IconGitHub width={17} height={17} />
                    <span>GitHub</span>
                    <IconArrowUpRight width={15} height={15} className="contact-tile-arrow" />
                  </a>
                ) : (
                  <div className="contact-social-tile is-unconfigured">
                    <IconGitHub width={17} height={17} />
                    <span>GitHub (Add URL)</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
