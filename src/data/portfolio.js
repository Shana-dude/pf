/**
 * Central configuration file for Rakshana M's portfolio.
 *
 * All links, contact info, skills, projects, education, certifications,
 * coding profiles, and timeline entries are managed from this single file.
 */

export const PROFILE = {
  name: 'RAKSHANA M',
  shortName: 'Rakshana M',
  monogram: 'RM',
  headline: 'Aspiring AI Engineer | Cloud & MLOps Enthusiast',
  intro:
    "I'm a third-year Artificial Intelligence and Data Science undergraduate at Sri Eshwar College of Engineering, passionate about building intelligent applications and deploying scalable AI solutions.",
  supporting:
    'Exploring the intersection of Artificial Intelligence, Machine Learning, Cloud Computing, and DevOps.',
  location: 'Tamil Nadu, India',
  institution: 'Sri Eshwar College of Engineering',
  degree: 'B.Tech in Artificial Intelligence & Data Science (2024 – 2028)',
  availability: 'Available for internships & opportunities',

  /**
   * Drop your photo into `public/profile.jpg` and set this to `'/profile.jpg'`.
   * Leave empty (`''`) to display the clean editorial placeholder frame.
   */
  profileImage: '/profile.jpg',
  profileImageAlt: 'Portrait of Rakshana M',

  /**
   * Drop your resume PDF into `public/resume/Rakshana_M_Resume.pdf`
   * and set this to `'/resume/Rakshana_M_Resume.pdf'`.
   */
  resumeUrl: '/resume/Rakshana_M_Resume.pdf',
  resumeFilename: 'Rakshana_M_Resume.pdf',

  social: {
    linkedin: 'https://www.linkedin.com/in/rakshana-m/',
    github: 'https://github.com/Shana-dude',
    // Taken verbatim from your uploaded resume PDF — please verify domain (`.c.in` vs `.ac.in`)
    email: 'rakshana.m2024aids@sece.c.in',
    // Taken verbatim from your uploaded resume PDF — please verify country code (`+91`)
    phone: '+7397177438',
  },
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT = {
  paragraphs: [
    "I'm Rakshana, an Artificial Intelligence and Data Science undergraduate who enjoys transforming ideas into practical technology solutions.",
    'My interests include Artificial Intelligence, Machine Learning, Computer Vision, Full-Stack Development, Cloud Computing, and MLOps.',
    'I enjoy solving programming problems, exploring new technologies, and building applications that combine intelligent systems with real-world usability.',
  ],
  stats: [
    {
      value: '150+',
      label: 'LeetCode problems solved',
      meta: 'Global rank: 1,621,251',
    },
    {
      value: '800+',
      label: 'SkillRack problems solved',
      meta: '200+ Bronzes earned',
    },
    {
      value: '8.4 CGPA',
      label: 'B.Tech AI & DS (2024 – 2028)',
      meta: 'Up to 4th semester',
    },
    {
      value: 'GCI 2026',
      label: 'Platinum Ambassador',
      meta: 'GCI World 2026 Program',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    description: 'Core languages used for coursework, problem solving, and application development.',
    items: ['C', 'C++', 'Python', 'Java', 'SQL'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: 'sparkles',
    description: 'Applied intelligence domains explored across projects and academic study.',
    items: [
      'Machine Learning',
      'Deep Learning fundamentals',
      'Computer Vision',
      'Generative AI',
      'LLM-based applications',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Platforms',
    icon: 'cloud',
    description: 'Cloud infrastructure and hosting platforms used to deploy and run applications.',
    items: ['AWS', 'EC2', 'S3', 'IAM', 'Vercel', 'Render', 'Cloud Deployment'],
  },
  {
    id: 'devops-mlops',
    title: 'DevOps & MLOps',
    icon: 'workflow',
    description: 'Tooling for versioning, containerization, automated workflows, and ML lifecycle tracking.',
    items: ['Linux', 'Git', 'GitHub', 'Docker', 'CI/CD', 'GitHub Actions', 'MLflow', 'DVC'],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    icon: 'pipeline',
    description: 'Core pipeline concepts for moving, preparing, and structuring analytical data.',
    items: ['ETL/ELT', 'Data Ingestion', 'Data Pipelines', 'Data Transformation'],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: 'layout',
    description: 'Frontend and backend frameworks for building end-to-end web interfaces and APIs.',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'Flask', 'Streamlit'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    description: 'Relational and document data stores worked with across full-stack applications.',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'RDBMS', 'NoSQL'],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    icon: 'layers',
    description: 'Foundational computer science and analytical disciplines underpinning engineering work.',
    items: ['DSA', 'OOP (Java)', 'Data Analytics', 'Data Visualization', 'Basic System Design'],
  },
  {
    id: 'tools',
    title: 'Tools & IDEs',
    icon: 'wrench',
    description: 'Everyday development, experimentation, spreadsheet analytics, and reporting tools.',
    items: ['VS Code', 'Jupyter Notebook', 'Power BI', 'Microsoft Excel', 'PowerPoint', 'Git'],
  },
];

export const PROJECTS = [
  {
    id: 'hydrowatch',
    index: '01',
    title: 'HydroWatch',
    subtitle: 'MLflow | DVC | CI/CD | AWS EC2',
    category: 'MLOps & Cloud Deployment',
    description:
      'Developed a flood risk prediction and early-warning system using FastAPI, React, MongoDB, and Machine Learning, with Docker, MLflow, DVC, CI/CD, and AWS EC2 deployment.',
    highlights: [
      'Machine Learning',
      'Model tracking',
      'Data versioning',
      'CI/CD',
      'Cloud deployment',
    ],
    stack: ['FastAPI', 'React', 'MongoDB', 'Docker', 'MLflow', 'DVC', 'CI/CD', 'AWS EC2'],
    visualKey: 'hydrowatch',
    surfaceClass: 'project-surface--hydro',
    featured: true,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'ecommerce',
    index: '02',
    title: 'E-Commerce Platform',
    subtitle: 'MERN Stack & Cloud Deployment',
    category: 'Full-Stack Web Engineering',
    description:
      'Developed a full-stack MERN e-commerce platform with authentication and core shopping functionalities, deployed on Vercel and Render using Git/GitHub for version control and development workflow.',
    highlights: [
      'Full-stack development',
      'Authentication',
      'MongoDB',
      'Cloud deployment',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Vercel', 'Render', 'Git'],
    visualKey: 'ecommerce',
    surfaceClass: 'project-surface--commerce',
    featured: false,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'traffic-management',
    index: '03',
    title: 'Traffic Management System',
    subtitle: 'Python | Flask',
    category: 'Computer Vision & Deep Learning',
    description:
      'Developed a computer vision and deep learning-based system for real-time traffic analysis and intelligent vehicle monitoring, including vehicle detection and tracking.',
    highlights: [
      'Computer Vision',
      'Vehicle detection',
      'Deep Learning',
      'Traffic analysis',
    ],
    stack: ['Python', 'Flask', 'Computer Vision', 'Deep Learning'],
    visualKey: 'traffic',
    surfaceClass: 'project-surface--traffic',
    featured: false,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'echoverse',
    index: '04',
    title: 'EchoVerse',
    subtitle: 'LLM | Generative AI',
    category: 'Generative AI Application',
    description:
      'Developed an AI-powered audiobook creation system that transforms user-provided text into expressive, natural-sounding downloadable audio.',
    highlights: [
      'Generative AI application',
      'IBM Watson integration',
      'Text-to-speech',
      'Audio generation',
    ],
    stack: ['LLM', 'Generative AI', 'IBM Watson', 'Text-to-Speech'],
    visualKey: 'echoverse',
    surfaceClass: 'project-surface--echo',
    featured: false,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'salessense',
    index: '05',
    title: 'SalesSense',
    subtitle: 'Data Analysis | Microsoft Excel',
    category: 'Data Analytics & Visualization',
    description:
      'Developed an interactive sales analysis dashboard using Microsoft Excel to identify revenue trends, top-performing products, regional sales performance, and monthly sales patterns through Pivot Tables, charts, and slicers.',
    highlights: [
      'Interactive Excel dashboard',
      'Pivot Tables & slicers',
      'Regional sales analysis',
      'Revenue trend reporting',
    ],
    stack: ['Microsoft Excel', 'Pivot Tables', 'Data Analysis', 'Data Visualization'],
    visualKey: 'salessense',
    surfaceClass: 'project-surface--sales',
    featured: false,
    githubUrl: '',
    liveUrl: '',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'gci-2026',
    period: '2026',
    title: 'GCI World 2026',
    role: 'Platinum Ambassador & Program Participant',
    tag: 'Leadership & Community',
    description:
      'Selected as a Platinum Ambassador and active participant in the GCI World 2026 program.',
  },
  {
    id: 'far-away-2026',
    period: '2026',
    title: 'Far Away',
    role: 'Semi Finalist',
    tag: 'Competition',
    description: 'Recognized as a Semi Finalist in Far Away — 2026.',
  },
  {
    id: 'mavenly-2025',
    period: '2025',
    title: 'Mavenly',
    role: 'Data Analytics Internship',
    tag: 'Internship',
    description: 'Completed a Data Analytics Internship at Mavenly.',
  },
  {
    id: 'prompthon-2025',
    period: '2025',
    title: 'Prompthon — Arjun College',
    role: 'Secured Second Place',
    tag: 'Achievement',
    description: 'Secured Second Place in Prompthon at Arjun College.',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    period: '2024 – 2028',
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'Sri Eshwar College of Engineering',
    score: 'CGPA: 8.4 (up to 4th sem)',
  },
  {
    id: 'hsc',
    period: '2022 – 2024',
    degree: 'HSC (Higher Secondary)',
    institution: 'Kamaraajar Matriculation Hr Sec School',
    score: '94%',
  },
  {
    id: 'sslc',
    period: '2021 – 2022',
    degree: 'SSLC (Secondary)',
    institution: 'Kamaraajar Matriculation Hr Sec School',
    score: '94.6%',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    issuerKey: 'aws',
    status: 'Certified',
    statusNote: 'Earned professional certification',
    periodLabel: 'Validity',
    periodValue: '2026 – 2029',
    category: 'Cloud Computing',
    variant: 'certified',
  },
  {
    id: 'nptel-responsible-ai',
    title: 'Responsible AI and Safety Systems',
    issuer: 'NPTEL',
    issuerKey: 'nptel',
    status: 'Completed',
    statusNote: 'Successfully Completed',
    periodLabel: 'Year',
    periodValue: '2026',
    category: 'Artificial Intelligence & Responsible AI',
    variant: 'completed',
  },
  {
    id: 'aws-ai-practitioner',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    issuerKey: 'aws',
    status: 'In Progress',
    statusNote: 'Upcoming certification',
    periodLabel: 'Status',
    periodValue: 'Upcoming',
    category: 'Artificial Intelligence & Generative AI',
    variant: 'in-progress',
  },
];

export const CODING_PROFILES = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    stat: '150+ problems solved',
    detail: 'Global rank: 1,621,251',
    url: 'https://leetcode.com/u/RakshanaM/',
  },
  {
    id: 'skillrack',
    platform: 'SkillRack',
    stat: '800+ problems solved',
    detail: '200+ Bronzes',
    url: 'https://www.skillrack.com/faces/resume.xhtml?id=514513&key=888fd8d2d6f525b4be71f5d4d1c583c91002ee58',
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    stat: '3★ C · 3★ C++',
    detail: '2★ Problem Solving',
    url: 'https://www.hackerrank.com/profile/rakshana_m2024a1',
  },
  {
    id: 'codeforces',
    platform: 'Codeforces',
    stat: '@mrakshana392',
    detail: 'Competitive programming',
    url: 'https://codeforces.com/profile/mrakshana392',
  },
];
