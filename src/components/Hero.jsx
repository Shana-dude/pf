import React, { useState } from 'react';
import { PROFILE } from '../data/portfolio.js';
import {
  IconArrowRight,
  IconDownload,
  IconGitHub,
  IconLinkedIn,
  IconMapPin,
} from './Icons.jsx';

export default function Hero() {
  const [resumeNotice, setResumeNotice] = useState(false);

  const hasResume = Boolean(PROFILE.resumeUrl && PROFILE.resumeUrl.trim());
  const hasLinkedIn = Boolean(PROFILE.social.linkedin && PROFILE.social.linkedin.startsWith('http'));
  const hasGitHub = Boolean(PROFILE.social.github && PROFILE.social.github.startsWith('http'));
  const hasProfileImage = Boolean(PROFILE.profileImage && PROFILE.profileImage.trim());

  const handleMissingResume = () => {
    setResumeNotice(true);
    window.setTimeout(() => setResumeNotice(false), 3800);
  };

  return (
    <section id="hero" className="hero">
      {/* Subtle architectural dot grid & calm orbital linework */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-dot-grid" />
        <svg className="hero-orbital" viewBox="0 0 900 900" fill="none">
          <circle
            cx="640"
            cy="310"
            r="260"
            stroke="#3659D9"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="4 10"
            className="hero-orbit-ring-slow"
          />
          <circle
            cx="640"
            cy="310"
            r="360"
            stroke="#171717"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
          <circle cx="468" cy="118" r="3.5" fill="#3659D9" fillOpacity="0.4" />
          <circle cx="835" cy="480" r="2.5" fill="#171717" fillOpacity="0.22" />
          <line
            x1="120"
            y1="560"
            x2="860"
            y2="560"
            stroke="#EAEAEA"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </svg>
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-meta-row">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="location-tag">
              <IconMapPin width={14} height={14} />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="hero-name">{PROFILE.name}</h1>

          <p className="hero-headline">{PROFILE.headline}</p>

          <p className="hero-intro">{PROFILE.intro}</p>

          <p className="hero-supporting">{PROFILE.supporting}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <IconArrowRight width={16} height={16} />
            </a>

            {hasResume ? (
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="btn btn-secondary"
              >
                <IconDownload width={16} height={16} />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleMissingResume}
              >
                <IconDownload width={16} height={16} />
                Download Resume
              </button>
            )}
          </div>

          {resumeNotice && (
            <p className="hero-notice" role="status">
              Add your PDF to <code>public/resume/</code> and set <code>resumeUrl</code> in{' '}
              <code>src/data/portfolio.js</code>.
            </p>
          )}

          <div className="hero-socials">
            <span className="hero-socials-label">Profiles</span>
            <span className="hero-socials-divider" aria-hidden="true" />
            {hasLinkedIn ? (
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn profile"
              >
                <IconLinkedIn width={17} height={17} />
                <span>LinkedIn</span>
              </a>
            ) : (
              <span
                className="social-icon-btn is-unconfigured"
                title="Configure linkedin URL in src/data/portfolio.js"
              >
                <IconLinkedIn width={17} height={17} />
                <span>LinkedIn</span>
              </span>
            )}

            {hasGitHub ? (
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub profile"
              >
                <IconGitHub width={17} height={17} />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                className="social-icon-btn is-unconfigured"
                title="Configure github URL in src/data/portfolio.js"
              >
                <IconGitHub width={17} height={17} />
                <span>GitHub</span>
              </span>
            )}
          </div>
        </div>

        <aside className="hero-visual" aria-label="Profile portrait and academic summary">
          <div className="portrait-frame">
            <span className="frame-tick frame-tick--tl" aria-hidden="true" />
            <span className="frame-tick frame-tick--tr" aria-hidden="true" />
            <span className="frame-tick frame-tick--bl" aria-hidden="true" />
            <span className="frame-tick frame-tick--br" aria-hidden="true" />

            {hasProfileImage ? (
              <div className="portrait-image-wrap">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.profileImageAlt}
                  className="portrait-image"
                />
                <span className="portrait-badge">AI / ML</span>
              </div>
            ) : (
              <div className="portrait-placeholder">
                <div className="portrait-placeholder-grid" aria-hidden="true" />
                <div className="portrait-monogram-wrap">
                  <span className="portrait-index">PORTRAIT</span>
                  <span className="portrait-monogram">{PROFILE.monogram}</span>
                  <span className="portrait-caption">
                    Profile photo placeholder
                  </span>
                </div>
                <div className="portrait-spec" aria-hidden="true">
                  <span>public/profile.jpg</span>
                  <span>1:1</span>
                </div>
              </div>
            )}
          </div>

          <div className="portrait-meta-card">
            <div className="portrait-meta-item">
              <span className="portrait-meta-label">Institution</span>
              <span className="portrait-meta-value">{PROFILE.institution}</span>
            </div>
            <div className="portrait-meta-divider" aria-hidden="true" />
            <div className="portrait-meta-item">
              <span className="portrait-meta-label">Focus</span>
              <span className="portrait-meta-value">AI, Cloud &amp; MLOps</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
