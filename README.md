# Mursi — Cloud Engineer Portfolio

Production-ready portfolio built with **React + Vite + Tailwind CSS**.

## Stack
- React 18
- Vite 5
- Tailwind CSS 3
- Lucide React icons
- Fontshare (Clash Display, Satoshi) + Google Fonts (Inter, DM Mono)

## Getting started

```bash
npm install
npm run dev        # localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Framework preset: **Vite** (auto-detected)
4. Deploy — done

## Project structure

```
src/
├── components/
│   ├── ui/              # Shared primitives (Card, Section, HexGrid…)
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── ProfileCard.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Certifications.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Loader.jsx
│   └── ScrollProgress.jsx
├── data/
│   ├── projects.js
│   ├── experience.js
│   ├── certifications.js
│   └── skills.js
├── hooks/
│   ├── useCounter.js
│   └── useActiveSection.js
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
```

## Customisation

- **Content**: edit files in `src/data/` — no UI code changes needed
- **Links**: update `github`, `linkedin`, `email` in `src/data/skills.js`
- **CV**: place your CV at `public/cv.pdf`
- **Profile photo**: replace the SVG silhouette in `ProfileCard.jsx` with an `<img>` tag
