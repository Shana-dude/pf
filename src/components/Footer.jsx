import React from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <a href="#hero" className="footer-brand">
            <span className="navbar-monogram">{PROFILE.monogram}</span>
            <span>{PROFILE.shortName}</span>
          </a>
          <p className="footer-tagline">{PROFILE.headline}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="footer-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-meta">
          <span>© {year} {PROFILE.shortName}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
