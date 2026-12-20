import React from 'react';

const iconProps = {
  width: 14,
  height: 14,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

/**
 * Crisp, self-contained vector icons for every skill in the Skills section.
 * Works offline, renders razor-sharp on retina displays, and replaces
 * the previous 2-letter text badges with real recognizable symbols.
 */
export function SkillIcon({ skill }) {
  switch (skill) {
    /* ---------- Programming Languages ---------- */
    case 'C':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" stroke="#2563EB" fill="#2563EB" fillOpacity="0.08" />
          <path d="M15.4 9.2a4.3 4.3 0 1 0 0 5.6" stroke="#1D4ED8" strokeWidth="2.3" />
        </svg>
      );
    case 'C++':
      return (
        <svg {...iconProps} viewBox="0 0 24 24">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" stroke="#2563EB" fill="#2563EB" fillOpacity="0.08" />
          <path d="M11.6 9.3a3.6 3.6 0 1 0 0 5.4" stroke="#1D4ED8" strokeWidth="2" />
          <path d="M14.2 12h2.6M15.5 10.7v2.6" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M18 12h2M19 11v2" stroke="#1D4ED8" strokeWidth="1.4" />
        </svg>
      );
    case 'Python':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2.5c-3.1 0-4.9 1.3-4.9 3.6v2.1h5.1v.9H5.6C3.5 9.1 2 10.9 2 13.7s1.3 4.5 3.4 4.5h1.9v-2.4c0-2 1.6-3.7 3.7-3.7h4.6c1.5 0 2.7-1.2 2.7-2.7V6.1c0-2.3-2.1-3.6-6.4-3.6Z"
            fill="#3776AB"
          />
          <circle cx="9.2" cy="5.6" r="1" fill="#FFFFFF" />
          <path
            d="M12.1 21.5c3.1 0 4.9-1.3 4.9-3.6v-2.1h-5.1v-.9h6.5c2.1 0 3.6-1.8 3.6-4.6s-1.3-4.5-3.4-4.5h-1.9v2.4c0 2-1.6 3.7-3.7 3.7H8.4c-1.5 0-2.7 1.2-2.7 2.7v3.3c0 2.3 2.1 3.6 6.4 3.6Z"
            fill="#D4A017"
          />
          <circle cx="14.8" cy="18.4" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'Java':
      return (
        <svg {...iconProps} stroke="#C2410C">
          <path d="M5 14h10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z" fill="#EA580C" fillOpacity="0.12" />
          <path d="M15 14.5h1.6a1.9 1.9 0 0 1 0 3.8H14" />
          <path d="M4 20.5h13" />
          <path d="M8.5 10.5c0-1.4 1.4-2 1.4-3.5S8.5 5 8.5 3.8" />
          <path d="M12 10.5c0-1.4 1.4-2 1.4-3.5" />
        </svg>
      );
    case 'SQL':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <ellipse cx="12" cy="5.5" rx="7" ry="2.6" fill="#3659D9" fillOpacity="0.12" />
          <path d="M5 5.5v13c0 1.45 3.13 2.6 7 2.6s7-1.15 7-2.6v-13" />
          <path d="M5 12c0 1.45 3.13 2.6 7 2.6s7-1.15 7-2.6" />
        </svg>
      );

    /* ---------- AI & Machine Learning ---------- */
    case 'Machine Learning':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <circle cx="5.5" cy="7" r="2" />
          <circle cx="5.5" cy="17" r="2" />
          <circle cx="12" cy="12" r="2.3" fill="#3659D9" fillOpacity="0.16" />
          <circle cx="18.5" cy="7" r="2" />
          <circle cx="18.5" cy="17" r="2" />
          <path d="m7.2 8.2 3 2.4M7.2 15.8l3-2.4M13.8 10.6l3-2.4M13.8 13.4l3 2.4" />
        </svg>
      );
    case 'Deep Learning fundamentals':
      return (
        <svg {...iconProps} stroke="#4F46E5">
          <circle cx="4.5" cy="6.5" r="1.7" />
          <circle cx="4.5" cy="12" r="1.7" />
          <circle cx="4.5" cy="17.5" r="1.7" />
          <circle cx="12" cy="8.5" r="1.7" fill="#4F46E5" fillOpacity="0.18" />
          <circle cx="12" cy="15.5" r="1.7" fill="#4F46E5" fillOpacity="0.18" />
          <circle cx="19.5" cy="12" r="2" fill="#4F46E5" fillOpacity="0.2" />
          <path d="M6.2 7l4.1 1.2M6.2 12l4.1-3M6.2 12l4.1 3M6.2 17l4.1-1.2M13.7 9l4 2.3M13.7 15l4-2.3" strokeWidth="1.25" />
        </svg>
      );
    case 'Computer Vision':
      return (
        <svg {...iconProps} stroke="#0F766E">
          <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.7" fill="#0F766E" fillOpacity="0.18" />
          <path d="M3 6V3.5h2.5M21 6V3.5h-2.5M3 18v2.5h2.5M21 18v2.5h-2.5" strokeWidth="1.5" />
        </svg>
      );
    case 'Generative AI':
      return (
        <svg {...iconProps} stroke="#7C3AED">
          <path
            d="M12 3c.7 4.4 2.6 6.3 7 7-4.4.7-6.3 2.6-7 7-.7-4.4-2.6-6.3-7-7 4.4-.7 6.3-2.6 7-7Z"
            fill="#7C3AED"
            fillOpacity="0.14"
          />
          <path d="M18.5 15.5c.3 1.7 1.1 2.5 2.8 2.8-1.7.3-2.5 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.3 2.5-1.1 2.8-2.8Z" strokeWidth="1.4" />
        </svg>
      );
    case 'LLM-based applications':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <path d="M4 5.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 4v-4H6a2 2 0 0 1-2-2v-8Z" fill="#3659D9" fillOpacity="0.08" />
          <path d="M8.5 8h7M8.5 11.5h4.5" />
        </svg>
      );

    /* ---------- Cloud & Platforms ---------- */
    case 'AWS':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 14.5h11a3.5 3.5 0 0 0 .4-6.98A4.8 4.8 0 0 0 8.5 6.8a3.4 3.4 0 0 0-2 7.7Z" fill="#232F3E" fillOpacity="0.1" stroke="#232F3E" strokeWidth="1.6" />
          <path d="M5 17.8c4 2.7 10 2.7 14.2 0" stroke="#D97706" strokeWidth="1.9" strokeLinecap="round" />
          <path d="m17.5 17 2 .4-.7 2" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'EC2':
      return (
        <svg {...iconProps} stroke="#D97706">
          <rect x="6" y="6" width="12" height="12" rx="2" fill="#D97706" fillOpacity="0.12" />
          <path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" strokeWidth="1.5" />
        </svg>
      );
    case 'S3':
      return (
        <svg {...iconProps} stroke="#15803D">
          <path d="M5.5 6.5h13l-1.8 12.2a2 2 0 0 1-2 1.7H9.3a2 2 0 0 1-2-1.7L5.5 6.5Z" fill="#16A34A" fillOpacity="0.12" />
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.2" fill="#FFFFFF" />
          <path d="M9.5 12.5h5" />
        </svg>
      );
    case 'IAM':
      return (
        <svg {...iconProps} stroke="#B91C1C">
          <path d="M12 3 20 6.5v5.8c0 4.8-3.2 8-8 9.2-4.8-1.2-8-4.4-8-9.2V6.5L12 3Z" fill="#DC2626" fillOpacity="0.09" />
          <circle cx="12" cy="10.5" r="2" />
          <path d="M12 12.5v3" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg width={13} height={13} viewBox="0 0 24 24" fill="#171717" aria-hidden="true">
          <path d="M12 3.5 22 20.5H2L12 3.5Z" />
        </svg>
      );
    case 'Render':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#171717" fillOpacity="0.08" stroke="#171717" strokeWidth="1.5" />
          <path d="M8.5 16.5v-5a3.5 3.5 0 0 1 7 0v1.2a2 2 0 0 1-2 2H11" stroke="#171717" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="15.8" cy="7.8" r="1.4" fill="#3659D9" />
        </svg>
      );
    case 'Cloud Deployment':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <path d="M6.5 17.5h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.5 9.2a3.7 3.7 0 0 0-2 8.3Z" fill="#3659D9" fillOpacity="0.08" />
          <path d="M12 14.5v-6M9.6 10.7 12 8.3l2.4 2.4" />
        </svg>
      );

    /* ---------- DevOps & MLOps ---------- */
    case 'Linux':
      return (
        <svg {...iconProps} stroke="#171717">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="#171717" fillOpacity="0.05" />
          <path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4" />
        </svg>
      );
    case 'Git':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" fillOpacity="0.14" stroke="#F05032" strokeWidth="1.7" />
          <circle cx="12" cy="8.5" r="1.4" fill="#F05032" />
          <circle cx="12" cy="15.5" r="1.4" fill="#F05032" />
          <circle cx="15.5" cy="12" r="1.4" fill="#F05032" />
          <path d="M12 9.9v4.2M13 9.4l1.7 1.7" stroke="#F05032" strokeWidth="1.4" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="#171717" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case 'Docker':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 13.5h15.2c1.2 0 2-.5 2.5-1.3-.8-.5-1.7-.6-2.5-.3-.2-1-.9-1.7-1.7-2-.6.8-.7 1.9-.3 2.8" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 13.5c.3 3.7 2.9 6 7 6 4.7 0 7.7-2.4 8.5-6" fill="#0EA5E9" fillOpacity="0.16" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="4.5" y="10" width="2.8" height="2.4" rx="0.4" fill="#0284C7" />
          <rect x="8.1" y="10" width="2.8" height="2.4" rx="0.4" fill="#0284C7" />
          <rect x="11.7" y="10" width="2.8" height="2.4" rx="0.4" fill="#0284C7" />
          <rect x="8.1" y="6.8" width="2.8" height="2.4" rx="0.4" fill="#0284C7" />
        </svg>
      );
    case 'CI/CD':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L19.5 9" />
          <path d="M19.5 4.8V9h-4.2" />
          <path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4.5 15" />
          <path d="M4.5 19.2V15h4.2" />
        </svg>
      );
    case 'GitHub Actions':
      return (
        <svg {...iconProps} stroke="#2563EB">
          <circle cx="12" cy="12" r="8.5" fill="#2563EB" fillOpacity="0.08" />
          <path d="m10 8.5 6 3.5-6 3.5v-7Z" fill="#2563EB" />
        </svg>
      );
    case 'MLflow':
      return (
        <svg {...iconProps} stroke="#0284C7">
          <circle cx="12" cy="12" r="8.5" fill="#0284C7" fillOpacity="0.08" />
          <path d="M12 6.5a5.5 5.5 0 1 1-4.8 8.1" />
          <path d="M12 6.5v5.5l3.5 2" />
        </svg>
      );
    case 'DVC':
      return (
        <svg {...iconProps} stroke="#7C3AED">
          <circle cx="6.5" cy="7" r="2.2" fill="#7C3AED" fillOpacity="0.16" />
          <circle cx="6.5" cy="17" r="2.2" fill="#7C3AED" fillOpacity="0.16" />
          <circle cx="17.5" cy="12" r="2.5" fill="#7C3AED" fillOpacity="0.16" />
          <path d="M8.6 7.8 15.2 11M8.6 16.2 15.2 13M6.5 9.2v5.6" />
        </svg>
      );

    /* ---------- Data Engineering ---------- */
    case 'ETL/ELT':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <rect x="2.5" y="7" width="5" height="10" rx="1.2" fill="#3659D9" fillOpacity="0.12" />
          <rect x="9.5" y="5" width="5" height="14" rx="1.2" fill="#3659D9" fillOpacity="0.2" />
          <rect x="16.5" y="7" width="5" height="10" rx="1.2" fill="#3659D9" fillOpacity="0.12" />
          <path d="M7.5 12h2M14.5 12h2" />
        </svg>
      );
    case 'Data Ingestion':
      return (
        <svg {...iconProps} stroke="#0F766E">
          <path d="M12 3.5v11" />
          <path d="m7.5 10 4.5 4.5 4.5-4.5" />
          <path d="M4.5 18.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2" />
        </svg>
      );
    case 'Data Pipelines':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <circle cx="5" cy="12" r="2.2" fill="#3659D9" fillOpacity="0.16" />
          <circle cx="12" cy="6.5" r="2.2" />
          <circle cx="12" cy="17.5" r="2.2" />
          <circle cx="19" cy="12" r="2.2" fill="#3659D9" fillOpacity="0.16" />
          <path d="m6.8 10.6 3.4-2.8M6.8 13.4l3.4 2.8M13.8 7.8l3.4 2.8M13.8 16.2l3.4-2.8" />
        </svg>
      );
    case 'Data Transformation':
      return (
        <svg {...iconProps} stroke="#7C3AED">
          <path d="M4 7h9l-2.5-2.5" />
          <path d="M20 17h-9l2.5 2.5" />
          <circle cx="17.5" cy="7" r="2.3" fill="#7C3AED" fillOpacity="0.15" />
          <rect x="4.5" y="14.7" width="4.6" height="4.6" rx="1" fill="#7C3AED" fillOpacity="0.15" />
        </svg>
      );

    /* ---------- Web Development ---------- */
    case 'HTML':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26" fillOpacity="0.16" stroke="#E34F26" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 8h7M9 12h6l-.4 4-2.6.8-2.6-.8" stroke="#E34F26" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'CSS':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#1572B6" fillOpacity="0.16" stroke="#1572B6" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.5 8h7l-.3 4H9.2M9.2 12l.4 4 2.4.8 2.4-.8" stroke="#1572B6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" stroke="#CA8A04" strokeWidth="1.2" />
          <path d="M10.8 11v5.2c0 1.4-.8 2-2 2-.6 0-1-.1-1.4-.4" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.2 12c-.4-.7-1-1-1.9-1-1 0-1.7.6-1.7 1.4 0 .9.7 1.2 1.8 1.6 1.2.4 2 .9 2 2 0 1.2-.9 2-2.3 2-1.1 0-1.9-.5-2.4-1.3" stroke="#171717" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'React.js':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0891B2" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" stroke="#0891B2" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" stroke="#0891B2" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" stroke="#0891B2" strokeWidth="1.5" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg {...iconProps} stroke="#15803D">
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" fill="#16A34A" fillOpacity="0.14" />
          <circle cx="12" cy="12" r="2.6" fill="#16A34A" />
        </svg>
      );
    case 'Express.js':
      return (
        <svg {...iconProps} stroke="#171717">
          <circle cx="12" cy="12" r="8.5" fill="#171717" fillOpacity="0.06" />
          <path d="M7.5 9.5h6M7.5 12h4.5M7.5 14.5h6M14.5 9.5l3 5M17.5 9.5l-3 5" strokeWidth="1.5" />
        </svg>
      );
    case 'Flask':
      return (
        <svg {...iconProps} stroke="#171717">
          <path d="M9.5 3.5h5M10.5 3.5v5.8L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3l-5.3-8.7V3.5" fill="#171717" fillOpacity="0.07" />
          <path d="M7.6 15.5h8.8" stroke="#3659D9" />
        </svg>
      );
    case 'Streamlit':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 16.5 12 6l9 10.5H3Z" fill="#FF4B4B" fillOpacity="0.16" stroke="#E11D48" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 6v10.5M7.5 11.2 12 16.5l4.5-5.3" stroke="#E11D48" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ---------- Databases ---------- */
    case 'MySQL':
      return (
        <svg {...iconProps} stroke="#00758F">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" fill="#00758F" fillOpacity="0.15" />
          <path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
          <path d="M8.5 13c1.8-1.4 5.2-1.4 7 0" stroke="#D97706" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg {...iconProps} stroke="#336791">
          <path d="M12 4.5c4.2 0 7.2 2.4 7.2 6.2 0 3.3-1.6 5.5-4.4 6.1v3.2l-2.8-1.5-2.8 1.5v-3.2c-2.8-.6-4.4-2.8-4.4-6.1 0-3.8 3-6.2 7.2-6.2Z" fill="#336791" fillOpacity="0.12" />
          <circle cx="9.8" cy="10.2" r="1" fill="#336791" />
          <circle cx="14.2" cy="10.2" r="1" fill="#336791" />
          <path d="M12 11.2v3.8" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5C8.5 7 6.5 10.6 6.5 14a5.5 5.5 0 0 0 11 0c0-3.4-2-7-5.5-11.5Z"
            fill="#16A34A"
            fillOpacity="0.2"
            stroke="#15803D"
            strokeWidth="1.6"
          />
          <path d="M12 5.5v16" stroke="#15803D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'RDBMS':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <rect x="3" y="4" width="18" height="16" rx="2" fill="#3659D9" fillOpacity="0.06" />
          <path d="M3 9.5h18M3 14.5h18M9.5 9.5V20" />
        </svg>
      );
    case 'NoSQL':
      return (
        <svg {...iconProps} stroke="#0F766E">
          <path d="M8 5a2 2 0 0 0-2 2v2.5c0 1.2-.8 2-2 2.5 1.2.5 2 1.3 2 2.5V17a2 2 0 0 0 2 2" />
          <path d="M16 5a2 2 0 0 1 2 2v2.5c0 1.2.8 2 2 2.5-1.2.5-2 1.3-2 2.5V17a2 2 0 0 1-2 2" />
          <circle cx="12" cy="12" r="1.4" fill="#0F766E" />
        </svg>
      );

    /* ---------- Core Concepts ---------- */
    case 'DSA':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <circle cx="12" cy="5.5" r="2.2" fill="#3659D9" fillOpacity="0.16" />
          <circle cx="6" cy="17.5" r="2.2" />
          <circle cx="18" cy="17.5" r="2.2" />
          <circle cx="12" cy="12" r="1.8" />
          <path d="M12 7.7v2.5M10.7 13.3 7.5 16M13.3 13.3 16.5 16" />
        </svg>
      );
    case 'OOP (Java)':
      return (
        <svg {...iconProps} stroke="#4F46E5">
          <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" fill="#4F46E5" fillOpacity="0.08" />
          <path d="m4 7.2 8 4.3 8-4.3M12 11.5V21" />
        </svg>
      );
    case 'Data Analytics':
      return (
        <svg {...iconProps} stroke="#0F766E">
          <path d="M4 19.5h16" />
          <rect x="6" y="12" width="3" height="5" rx="0.6" fill="#0F766E" fillOpacity="0.2" />
          <rect x="10.5" y="8" width="3" height="9" rx="0.6" fill="#0F766E" fillOpacity="0.3" />
          <rect x="15" y="5" width="3" height="12" rx="0.6" fill="#0F766E" fillOpacity="0.2" />
        </svg>
      );
    case 'Data Visualization':
      return (
        <svg {...iconProps} stroke="#3659D9">
          <path d="M12 4a8 8 0 1 0 8 8h-8V4Z" fill="#3659D9" fillOpacity="0.1" />
          <path d="M14.5 3.8A7.5 7.5 0 0 1 20.2 9.5h-5.7V3.8Z" fill="#3659D9" fillOpacity="0.32" />
        </svg>
      );
    case 'Basic System Design':
      return (
        <svg {...iconProps} stroke="#525252">
          <rect x="3" y="4" width="7" height="6" rx="1.4" fill="#171717" fillOpacity="0.05" />
          <rect x="14" y="4" width="7" height="6" rx="1.4" fill="#3659D9" fillOpacity="0.1" stroke="#3659D9" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.4" fill="#171717" fillOpacity="0.05" />
          <path d="M10 7h4M12 10v4" />
        </svg>
      );

    /* ---------- Tools & IDEs ---------- */
    case 'VS Code':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M16.8 3.2 20.5 5v14l-3.7 1.8L4 14.8l-1.5-1.2 1.5-3.2L16.8 3.2Z" fill="#007ACC" fillOpacity="0.14" stroke="#007ACC" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16.8 3.2v17.6M8.2 12l8.6 6.2M8.2 12l8.6-6.2" stroke="#007ACC" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'Jupyter Notebook':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 9.2c3-2.4 11-2.4 14 0" stroke="#F37626" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M5 14.8c3 2.4 11 2.4 14 0" stroke="#F37626" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="17.5" cy="5.5" r="1.5" fill="#737373" />
          <circle cx="6.5" cy="18.5" r="1.5" fill="#737373" />
        </svg>
      );
    case 'Power BI':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="12.5" width="4" height="8" rx="1" fill="#F2C811" stroke="#CA8A04" strokeWidth="1.1" />
          <rect x="10" y="8.5" width="4" height="12" rx="1" fill="#F2C811" stroke="#CA8A04" strokeWidth="1.1" />
          <rect x="16" y="4" width="4" height="16.5" rx="1" fill="#EAB308" stroke="#CA8A04" strokeWidth="1.1" />
        </svg>
      );
    case 'Microsoft Excel':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="2.2" fill="#16A34A" fillOpacity="0.14" stroke="#15803D" strokeWidth="1.5" />
          <path d="M9 4v16M9 9.5h11.5M9 14.5h11.5" stroke="#15803D" strokeWidth="1.1" strokeOpacity="0.55" />
          <path d="m5.3 9.5 2.4 5m0-5-2.4 5" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'PowerPoint':
      return (
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="13" rx="2" fill="#EA580C" fillOpacity="0.12" stroke="#C2410C" strokeWidth="1.5" />
          <path d="M12 17.5V21M8.5 21h7" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 8a3.2 3.2 0 1 0 3.2 3.2H12V8Z" fill="#EA580C" fillOpacity="0.5" />
        </svg>
      );

    default:
      return (
        <svg {...iconProps} stroke="#3659D9">
          <circle cx="12" cy="12" r="4" fill="#3659D9" fillOpacity="0.18" />
        </svg>
      );
  }
}
