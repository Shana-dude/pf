# Rakshana M — Personal Portfolio

A minimal, light-theme editorial personal portfolio built with **React**, **Vite**, and modern CSS, configured for zero-friction deployment on **Vercel**.

## Quick Customization

Everything editable lives in one file: **`src/data/portfolio.js`**.

1. **Profile Photo**: Save your portrait at `public/profile.jpg` and set `PROFILE.profileImage = '/profile.jpg'`.
2. **Resume PDF**: Save your resume at `public/resume/Rakshana_M_Resume.pdf` and set `PROFILE.resumeUrl = '/resume/Rakshana_M_Resume.pdf'`.
3. **Social Links & Email**: Fill in `PROFILE.social.linkedin`, `PROFILE.social.github`, and `PROFILE.social.email`.
4. **Project URLs**: Add `githubUrl` (and optional `liveUrl`) to each entry in `PROJECTS`. The **Live Demo** button appears automatically only when a valid `http://` or `https://` URL is provided.
5. **Prompthon Venue**: Update the `prompthon` entry in `EXPERIENCE_TIMELINE` with the full event venue name (the original prompt ended at `"Secured Second Place at Ar"`).

## Local Development

Requires [Node.js](https://nodejs.org/) (LTS recommended).

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this directory to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Vercel automatically detects `vite.config.js` and `vercel.json`, runs `npm run build`, and serves `dist/`.

## Structure

```text
├── public/
│   ├── favicon.svg
│   └── resume/              # Place Rakshana_M_Resume.pdf here
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectArt.jsx   # Custom conceptual SVG diagrams per project
│   │   ├── Projects.jsx
│   │   ├── ScrollReveal.jsx
│   │   ├── Skills.jsx
│   │   └── Timeline.jsx
│   ├── data/
│   │   └── portfolio.js     # Central content & links configuration
│   ├── styles/
│   │   ├── global.css
│   │   ├── sections.css
│   │   └── tokens.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```
