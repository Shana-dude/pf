import React from 'react';

const baseProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.65,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

export function IconArrowRight(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconArrowUpRight(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function IconDownload(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 4v11" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 19h14" />
    </svg>
  );
}

export function IconMapPin(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function IconGraduationCap(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
      <path d="M22 10v6" />
    </svg>
  );
}

export function IconAward(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="8.5" r="5" />
      <path d="m8.8 12.5-1.3 8 4.5-2.5 4.5 2.5-1.3-8" />
    </svg>
  );
}

export function IconTerminal(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3" />
      <path d="M12 15h5" />
    </svg>
  );
}

/* Issuer marks for Certifications (restrained editorial styling) */
export function AwsIssuerBadge({ earned = false }) {
  return (
    <div
      className={`issuer-badge ${earned ? 'issuer-badge--aws-earned' : 'issuer-badge--aws-upcoming'}`}
      aria-hidden="true"
    >
      <svg width="26" height="18" viewBox="0 0 36 24" fill="none">
        <text
          x="18"
          y="11"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Space Grotesk, system-ui, sans-serif"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          aws
        </text>
        <path
          d="M5 16.5C11.5 21 24.5 21 30.5 16.5"
          stroke={earned ? '#3659D9' : 'currentColor'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M27.6 15.8L31.2 16.3L29.6 19.6"
          stroke={earned ? '#3659D9' : 'currentColor'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function NptelIssuerBadge() {
  return (
    <div className="issuer-badge issuer-badge--nptel" aria-hidden="true">
      <svg width="26" height="18" viewBox="0 0 36 24" fill="none">
        <path
          d="M5 17V7l7 10V7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="15.5"
          y="7"
          width="15.5"
          height="10"
          rx="2"
          stroke="#3659D9"
          strokeWidth="1.5"
        />
        <path
          d="M19 12h8.5"
          stroke="#3659D9"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function AwsCertifiedSeal() {
  return (
    <div className="aws-cert-seal" aria-label="Earned AWS Certified badge">
      <svg width="34" height="38" viewBox="0 0 38 42" fill="none" aria-hidden="true">
        <path
          d="M19 2 34 9.5v13c0 9.4-6.4 15.8-15 17.8-8.6-2-15-8.4-15-17.8v-13L19 2Z"
          fill="#3659D9"
          fillOpacity="0.08"
          stroke="#3659D9"
          strokeWidth="1.5"
        />
        <path
          d="M19 6.5 30 12v10c0 6.8-4.5 11.7-11 13.4-6.5-1.7-11-6.6-11-13.4V12l11-5.5Z"
          fill="#FFFFFF"
          stroke="#3659D9"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <path
          d="m14.2 21.3 3.2 3.2 6.4-6.8"
          stroke="#3659D9"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="aws-cert-seal-text">
        <span className="aws-cert-seal-top">AWS CERTIFIED</span>
        <span className="aws-cert-seal-sub">Cloud Practitioner</span>
      </div>
    </div>
  );
}

export function IconCopy(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function IconGitHub(props) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function IconLinkedIn(props) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function IconUserPlaceholder(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c1.6-3.4 4.2-5 7-5s5.4 1.6 7 5" />
    </svg>
  );
}

/* Category Icons for Technical Skills */
export function CategoryIcon({ name, ...props }) {
  switch (name) {
    case 'code':
      return (
        <svg {...baseProps} {...props}>
          <path d="m8 9-4 3 4 3" />
          <path d="m16 9 4 3-4 3" />
          <path d="m14 5-4 14" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...baseProps} {...props}>
          <path d="M12 3v4" />
          <path d="M12 17v4" />
          <path d="M3 12h4" />
          <path d="M17 12h4" />
          <circle cx="12" cy="12" r="3.2" />
          <path d="m6.2 6.2 2.2 2.2" />
          <path d="m15.6 15.6 2.2 2.2" />
          <path d="m17.8 6.2-2.2 2.2" />
          <path d="m8.4 15.6-2.2 2.2" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...baseProps} {...props}>
          <path d="M6.5 18.5h11a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.2 9.4 4.1 4.1 0 0 0 6.5 18.5Z" />
        </svg>
      );
    case 'workflow':
      return (
        <svg {...baseProps} {...props}>
          <rect x="3" y="4" width="6" height="6" rx="1.5" />
          <rect x="15" y="4" width="6" height="6" rx="1.5" />
          <rect x="9" y="14" width="6" height="6" rx="1.5" />
          <path d="M6 10v2a2 2 0 0 0 2 2h1" />
          <path d="M18 10v2a2 2 0 0 1-2 2h-1" />
        </svg>
      );
    case 'pipeline':
      return (
        <svg {...baseProps} {...props}>
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="6" r="2.2" />
          <circle cx="12" cy="18" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <path d="m6.8 10.6 3.4-3.2" />
          <path d="m6.8 13.4 3.4 3.2" />
          <path d="m13.8 7.4 3.4 3.2" />
          <path d="m13.8 16.6 3.4-3.2" />
        </svg>
      );
    case 'layout':
      return (
        <svg {...baseProps} {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 9v11" />
        </svg>
      );
    case 'database':
      return (
        <svg {...baseProps} {...props}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...baseProps} {...props}>
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </svg>
      );
    case 'wrench':
    default:
      return (
        <svg {...baseProps} {...props}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.5-2.5 2.3-2.3-.5-.5Z" />
        </svg>
      );
  }
}

/* Subtle recognizable monograms / micro-icons for skill pills */
const SKILL_MARK_MAP = {
  C: 'C',
  'C++': '++',
  Python: 'Py',
  Java: 'Jv',
  SQL: 'DB',
  AWS: 'AW',
  EC2: 'E2',
  S3: 'S3',
  IAM: 'IM',
  Vercel: '▲',
  Render: 'Rn',
  Linux: 'Lx',
  Git: 'Gt',
  GitHub: 'GH',
  Docker: 'Dk',
  'CI/CD': 'CI',
  'GitHub Actions': 'GA',
  MLflow: 'ML',
  DVC: 'DV',
  HTML: 'H5',
  CSS: 'C3',
  JavaScript: 'JS',
  'React.js': 'Re',
  'Node.js': 'Nd',
  'Express.js': 'Ex',
  Flask: 'Fl',
  Streamlit: 'St',
  MySQL: 'MY',
  PostgreSQL: 'PG',
  MongoDB: 'MG',
  'VS Code': 'VS',
  'Jupyter Notebook': 'Jn',
  'Power BI': 'BI',
  'Microsoft Excel': 'Xl',
  PowerPoint: 'PP',
  RDBMS: 'RL',
  NoSQL: 'NS',
  'ETL/ELT': 'ET',
};

export function SkillBadgeMark({ skill }) {
  const mark = SKILL_MARK_MAP[skill];
  if (!mark) return null;
  return (
    <span className="skill-item-mark" aria-hidden="true">
      {mark}
    </span>
  );
}
