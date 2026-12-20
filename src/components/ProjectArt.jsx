import React from 'react';

function HydroWatchArt() {
  return (
    <svg
      className="project-art-svg"
      viewBox="0 0 560 320"
      fill="none"
      role="img"
      aria-label="Conceptual architectural diagram of HydroWatch MLOps pipeline from data versioning to AWS EC2 deployment"
    >
      {/* Topographic contour lines */}
      <g stroke="#3659D9" strokeOpacity="0.14" strokeWidth="1.2">
        <path d="M-20 250C70 220 130 270 220 235C310 200 370 265 460 225C510 202 545 215 585 200" />
        <path d="M-20 272C80 245 140 288 230 258C320 228 380 285 475 248C525 228 550 238 585 226" />
        <path d="M-20 294C90 272 155 306 245 280C335 254 395 302 485 270C530 254 555 262 585 252" />
      </g>

      {/* Subtle top label */}
      <text
        x="28"
        y="34"
        fill="#737373"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="10"
        letterSpacing="0.08em"
      >
        PIPELINE SCHEMATIC · CONCEPTUAL
      </text>
      <circle cx="518" cy="30" r="3.5" fill="#3659D9" />
      <circle cx="532" cy="30" r="3.5" fill="#3659D9" fillOpacity="0.3" />

      {/* Connecting pipeline spine */}
      <line
        x1="64"
        y1="142"
        x2="496"
        y2="142"
        stroke="#3659D9"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Pipeline Nodes */}
      {[
        { x: 34, label: 'DATA', sub: 'DVC' },
        { x: 140, label: 'MODEL', sub: 'MLflow' },
        { x: 246, label: 'BUILD', sub: 'Docker' },
        { x: 352, label: 'API', sub: 'FastAPI' },
        { x: 458, label: 'HOST', sub: 'AWS EC2' },
      ].map((node, i) => (
        <g key={node.label} transform={`translate(${node.x}, 106)`}>
          <rect
            width="76"
            height="72"
            rx="12"
            fill="#FFFFFF"
            stroke={i === 1 || i === 4 ? '#3659D9' : '#D9DFE9'}
            strokeWidth={i === 1 || i === 4 ? '1.5' : '1.1'}
          />
          <circle
            cx="38"
            cy="24"
            r="5"
            fill={i === 1 || i === 4 ? '#3659D9' : '#171717'}
            fillOpacity={i === 1 || i === 4 ? '1' : '0.18'}
          />
          <text
            x="38"
            y="45"
            textAnchor="middle"
            fill="#737373"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fontSize="8.5"
            letterSpacing="0.06em"
          >
            {node.label}
          </text>
          <text
            x="38"
            y="60"
            textAnchor="middle"
            fill="#171717"
            fontFamily="Space Grotesk, system-ui, sans-serif"
            fontSize="11.5"
            fontWeight="600"
          >
            {node.sub}
          </text>
        </g>
      ))}

      {/* Lower CI/CD feedback arc */}
      <path
        d="M496 178 C496 208, 72 208, 72 178"
        stroke="#171717"
        strokeOpacity="0.16"
        strokeWidth="1.1"
        strokeDasharray="3 5"
      />
      <rect x="234" y="196" width="92" height="20" rx="10" fill="#FFFFFF" stroke="#E2E6EF" />
      <text
        x="280"
        y="209.5"
        textAnchor="middle"
        fill="#525252"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="8.5"
        letterSpacing="0.06em"
      >
        CI / CD FLOW
      </text>
    </svg>
  );
}

function EcommerceArt() {
  return (
    <svg
      className="project-art-svg"
      viewBox="0 0 480 280"
      fill="none"
      role="img"
      aria-label="Conceptual full-stack MERN architecture diagram showing frontend, backend API, and MongoDB database"
    >
      <text
        x="26"
        y="32"
        fill="#737373"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="10"
        letterSpacing="0.08em"
      >
        MERN STACK · CLOUD TOPOLOGY
      </text>

      {/* Client card (top left) */}
      <g transform="translate(26, 62)">
        <rect width="176" height="148" rx="14" fill="#FFFFFF" stroke="#E0E0DC" strokeWidth="1.2" />
        <rect x="0" y="0" width="176" height="28" rx="14" fill="#F8F8F6" />
        <line x1="0" y1="28" x2="176" y2="28" stroke="#EAEAE6" />
        <circle cx="16" cy="14" r="3" fill="#D4D4D0" />
        <circle cx="27" cy="14" r="3" fill="#D4D4D0" />
        <text
          x="160"
          y="17.5"
          textAnchor="end"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8"
        >
          VERCEL
        </text>
        {/* Minimal UI wireframe */}
        <rect x="14" y="42" width="66" height="52" rx="6" fill="#F3F4F6" />
        <rect x="90" y="42" width="72" height="10" rx="4" fill="#171717" fillOpacity="0.82" />
        <rect x="90" y="59" width="54" height="7" rx="3.5" fill="#D4D4D0" />
        <rect x="90" y="72" width="40" height="7" rx="3.5" fill="#E5E5E1" />
        <rect x="14" y="106" width="148" height="26" rx="7" fill="#3659D9" fillOpacity="0.09" stroke="#3659D9" strokeOpacity="0.28" />
        <text
          x="88"
          y="123"
          textAnchor="middle"
          fill="#3659D9"
          fontFamily="Space Grotesk, system-ui, sans-serif"
          fontSize="10.5"
          fontWeight="600"
        >
          React Client + Auth
        </text>
      </g>

      {/* Connector arrows */}
      <path d="M202 122H260" stroke="#3659D9" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />
      <path d="M254 117L262 122L254 127" stroke="#3659D9" strokeOpacity="0.65" strokeWidth="1.3" />

      {/* Backend API card */}
      <g transform="translate(264, 62)">
        <rect width="190" height="74" rx="12" fill="#FFFFFF" stroke="#E0E0DC" strokeWidth="1.2" />
        <text
          x="16"
          y="25"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8.5"
          letterSpacing="0.06em"
        >
          RENDER · REST API
        </text>
        <text
          x="16"
          y="48"
          fill="#171717"
          fontFamily="Space Grotesk, system-ui, sans-serif"
          fontSize="14"
          fontWeight="600"
        >
          Node.js + Express.js
        </text>
        <circle cx="168" cy="37" r="4" fill="#3659D9" />
      </g>

      {/* Vertical connector */}
      <path d="M359 136V162" stroke="#171717" strokeOpacity="0.25" strokeWidth="1.3" strokeDasharray="3 3" />

      {/* Database card */}
      <g transform="translate(264, 162)">
        <rect width="190" height="64" rx="12" fill="#FFFFFF" stroke="#E0E0DC" strokeWidth="1.2" />
        <ellipse cx="32" cy="24" rx="11" ry="4" stroke="#171717" strokeWidth="1.3" />
        <path d="M21 24v16c0 2.2 4.9 4 11 4s11-1.8 11-4V24" stroke="#171717" strokeWidth="1.3" />
        <text
          x="56"
          y="29"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8.5"
          letterSpacing="0.06em"
        >
          PERSISTENCE
        </text>
        <text
          x="56"
          y="46"
          fill="#171717"
          fontFamily="Space Grotesk, system-ui, sans-serif"
          fontSize="13.5"
          fontWeight="600"
        >
          MongoDB Store
        </text>
      </g>

      {/* Footer note */}
      <line x1="26" y1="248" x2="454" y2="248" stroke="#E5E5E1" />
      <text
        x="26"
        y="265"
        fill="#737373"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="8.5"
        letterSpacing="0.05em"
      >
        GIT / GITHUB VERSION CONTROL WORKFLOW
      </text>
    </svg>
  );
}

function TrafficArt() {
  return (
    <svg
      className="project-art-svg"
      viewBox="0 0 480 280"
      fill="none"
      role="img"
      aria-label="Conceptual computer vision grid showing abstract vehicle detection bounding boxes across road lanes"
    >
      {/* Subtle coordinate grid */}
      <g stroke="#DFE3E8" strokeWidth="1">
        <line x1="0" y1="70" x2="480" y2="70" />
        <line x1="0" y1="140" x2="480" y2="140" />
        <line x1="0" y1="210" x2="480" y2="210" />
        <line x1="120" y1="0" x2="120" y2="280" />
        <line x1="240" y1="0" x2="240" y2="280" />
        <line x1="360" y1="0" x2="360" y2="280" />
      </g>

      {/* Stylized overhead lanes */}
      <rect x="0" y="96" width="480" height="88" fill="#E8ECEF" fillOpacity="0.6" />
      <line
        x1="0"
        y1="140"
        x2="480"
        y2="140"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeDasharray="12 10"
      />
      <rect x="196" y="0" width="88" height="280" fill="#E8ECEF" fillOpacity="0.45" />

      {/* Top label */}
      <rect x="22" y="20" width="194" height="24" rx="6" fill="#FFFFFF" stroke="#DFE3E8" />
      <text
        x="32"
        y="35.5"
        fill="#525252"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="9"
        letterSpacing="0.06em"
      >
        CV FRAME · OBJECT TRACKING
      </text>

      {/* Detection Box 1 */}
      <g transform="translate(76, 106)">
        <rect
          width="66"
          height="26"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#3659D9"
          strokeWidth="1.5"
        />
        <rect x="12" y="7" width="42" height="12" rx="3" fill="#3659D9" fillOpacity="0.14" />
        <rect x="-1" y="-14" width="38" height="12" rx="2" fill="#3659D9" />
        <text
          x="18"
          y="-5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="7.5"
          fontWeight="600"
        >
          TRK 01
        </text>
        <path d="M-28 13H-6" stroke="#3659D9" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
      </g>

      {/* Detection Box 2 */}
      <g transform="translate(310, 148)">
        <rect
          width="74"
          height="26"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#171717"
          strokeWidth="1.35"
        />
        <rect x="14" y="7" width="46" height="12" rx="3" fill="#171717" fillOpacity="0.1" />
        <rect x="-1" y="-14" width="38" height="12" rx="2" fill="#171717" />
        <text
          x="18"
          y="-5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="7.5"
          fontWeight="600"
        >
          TRK 02
        </text>
        <path d="M78 13H112" stroke="#171717" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 3" />
      </g>

      {/* Detection Box 3 */}
      <g transform="translate(226, 200)">
        <rect
          width="28"
          height="50"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#3659D9"
          strokeWidth="1.4"
        />
        <rect x="7" y="10" width="14" height="30" rx="3" fill="#3659D9" fillOpacity="0.14" />
        <rect x="34" y="4" width="38" height="12" rx="2" fill="#3659D9" />
        <text
          x="53"
          y="13"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="7.5"
          fontWeight="600"
        >
          TRK 03
        </text>
      </g>

      {/* Corner reticle ticks */}
      <path d="M22 258V242M22 258H38" stroke="#171717" strokeOpacity="0.35" strokeWidth="1.4" />
      <path d="M458 258V242M458 258H442" stroke="#171717" strokeOpacity="0.35" strokeWidth="1.4" />
      <path d="M458 22V38M458 22H442" stroke="#171717" strokeOpacity="0.35" strokeWidth="1.4" />
    </svg>
  );
}

function EchoVerseArt() {
  const bars = [
    14, 24, 18, 34, 48, 28, 62, 74, 44, 86, 54, 70, 38, 64, 80, 48, 32, 56, 40, 26, 34, 20, 14,
  ];
  return (
    <svg
      className="project-art-svg"
      viewBox="0 0 560 320"
      fill="none"
      role="img"
      aria-label="Conceptual illustration showing text input transforming via generative AI and IBM Watson into expressive audio waveforms"
    >
      <text
        x="30"
        y="34"
        fill="#737373"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="10"
        letterSpacing="0.08em"
      >
        TEXT → GENERATIVE AI → EXPRESSIVE AUDIO
      </text>

      {/* Source Text Panel */}
      <g transform="translate(30, 86)">
        <rect width="142" height="148" rx="14" fill="#FFFFFF" stroke="#E2DEE8" strokeWidth="1.2" />
        <text
          x="16"
          y="26"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8.5"
          letterSpacing="0.06em"
        >
          INPUT TEXT
        </text>
        <rect x="16" y="44" width="106" height="6" rx="3" fill="#171717" fillOpacity="0.72" />
        <rect x="16" y="59" width="94" height="6" rx="3" fill="#171717" fillOpacity="0.28" />
        <rect x="16" y="74" width="110" height="6" rx="3" fill="#171717" fillOpacity="0.22" />
        <rect x="16" y="89" width="84" height="6" rx="3" fill="#171717" fillOpacity="0.22" />
        <rect x="16" y="104" width="98" height="6" rx="3" fill="#3659D9" fillOpacity="0.35" />
        <rect x="16" y="119" width="60" height="6" rx="3" fill="#171717" fillOpacity="0.18" />
      </g>

      {/* Bridge */}
      <path d="M172 160H208" stroke="#3659D9" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />
      <g transform="translate(208, 128)">
        <rect width="78" height="64" rx="14" fill="#3659D9" />
        <text
          x="39"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Space Grotesk, system-ui, sans-serif"
          fontSize="11.5"
          fontWeight="600"
        >
          LLM
        </text>
        <text
          x="39"
          y="46"
          textAnchor="middle"
          fill="#E0E7FF"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8.5"
        >
          WATSON
        </text>
      </g>
      <path d="M286 160H322" stroke="#3659D9" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />

      {/* Audio Waveform Panel */}
      <g transform="translate(322, 86)">
        <rect width="208" height="148" rx="14" fill="#FFFFFF" stroke="#E2DEE8" strokeWidth="1.2" />
        <text
          x="18"
          y="26"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8.5"
          letterSpacing="0.06em"
        >
          AUDIO OUTPUT
        </text>
        <circle cx="186" cy="22" r="3.5" fill="#3659D9" />

        {/* Acoustic waveform bars */}
        <g transform="translate(18, 90)">
          {bars.map((height, idx) => {
            const isAccent = idx >= 6 && idx <= 15;
            return (
              <rect
                key={idx}
                x={idx * 7.6}
                y={-height / 2}
                width="3.8"
                height={height}
                rx="1.9"
                fill={isAccent ? '#3659D9' : '#171717'}
                fillOpacity={isAccent ? 0.78 - Math.abs(idx - 10) * 0.06 : 0.22}
              />
            );
          })}
        </g>

        <text
          x="18"
          y="130"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8"
          letterSpacing="0.05em"
        >
          DOWNLOADABLE AUDIOBOOK
        </text>
      </g>

      {/* Subtle bottom hairline */}
      <line x1="30" y1="274" x2="530" y2="274" stroke="#E6E2EC" />
    </svg>
  );
}

function SalesSenseArt() {
  const cols = [
    { x: 48, h: 46 },
    { x: 86, h: 68 },
    { x: 124, h: 54 },
    { x: 162, h: 88 },
    { x: 200, h: 74 },
    { x: 238, h: 102 },
    { x: 276, h: 82 },
  ];
  return (
    <svg
      className="project-art-svg"
      viewBox="0 0 480 280"
      fill="none"
      role="img"
      aria-label="Conceptual SalesSense analytics dashboard diagram illustrating monthly trend bars, pivot slicers, and regional summary"
    >
      <text
        x="26"
        y="32"
        fill="#737373"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fontSize="10"
        letterSpacing="0.08em"
      >
        EXCEL DASHBOARD · SALES ANALYTICS
      </text>

      {/* Main Chart Card */}
      <g transform="translate(26, 52)">
        <rect width="304" height="196" rx="14" fill="#FFFFFF" stroke="#DFE5E2" strokeWidth="1.2" />
        <text
          x="18"
          y="26"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8.5"
          letterSpacing="0.06em"
        >
          MONTHLY TREND PATTERN
        </text>

        {/* Horizontal guidelines */}
        <line x1="18" y1="68" x2="286" y2="68" stroke="#EFF2F0" />
        <line x1="18" y1="108" x2="286" y2="108" stroke="#EFF2F0" />
        <line x1="18" y1="148" x2="286" y2="148" stroke="#DFE5E2" />

        {/* Bars */}
        {cols.map((col, idx) => (
          <rect
            key={col.x}
            x={col.x - 16}
            y={148 - col.h}
            width="22"
            height={col.h}
            rx="4"
            fill={idx === 5 ? '#3659D9' : '#171717'}
            fillOpacity={idx === 5 ? '0.88' : '0.14'}
          />
        ))}

        {/* Trendline overlay */}
        <path
          d="M43 116 L81 94 L119 104 L157 74 L195 84 L233 56 L271 72"
          stroke="#3659D9"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="233" cy="56" r="3.5" fill="#FFFFFF" stroke="#3659D9" strokeWidth="2" />

        <text
          x="18"
          y="174"
          fill="#9A9A95"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8"
          letterSpacing="0.05em"
        >
          PIVOT TABLES · CHARTS · CONCEPTUAL VIEW
        </text>
      </g>

      {/* Slicer & Regional Panel */}
      <g transform="translate(346, 52)">
        <rect width="108" height="92" rx="12" fill="#FFFFFF" stroke="#DFE5E2" strokeWidth="1.2" />
        <text
          x="14"
          y="22"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8"
          letterSpacing="0.06em"
        >
          SLICERS
        </text>
        <rect x="14" y="34" width="80" height="16" rx="4" fill="#3659D9" fillOpacity="0.1" stroke="#3659D9" strokeOpacity="0.28" />
        <text x="22" y="45" fill="#3659D9" fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="7.5">Region</text>
        <rect x="14" y="56" width="80" height="14" rx="4" fill="#F3F5F4" />
        <text x="22" y="66" fill="#737373" fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="7.5">Category</text>
      </g>

      <g transform="translate(346, 158)">
        <rect width="108" height="90" rx="12" fill="#FFFFFF" stroke="#DFE5E2" strokeWidth="1.2" />
        <text
          x="14"
          y="22"
          fill="#737373"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="8"
          letterSpacing="0.06em"
        >
          SEGMENTS
        </text>
        <rect x="14" y="36" width="66" height="6" rx="3" fill="#3659D9" fillOpacity="0.72" />
        <rect x="14" y="50" width="52" height="6" rx="3" fill="#171717" fillOpacity="0.22" />
        <rect x="14" y="64" width="76" height="6" rx="3" fill="#171717" fillOpacity="0.14" />
      </g>
    </svg>
  );
}

export default function ProjectArt({ visualKey }) {
  switch (visualKey) {
    case 'hydrowatch':
      return <HydroWatchArt />;
    case 'ecommerce':
      return <EcommerceArt />;
    case 'traffic':
      return <TrafficArt />;
    case 'echoverse':
      return <EchoVerseArt />;
    case 'salessense':
      return <SalesSenseArt />;
    default:
      return null;
  }
}
