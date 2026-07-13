# Belhadj Anas — Portfolio

React + Vite portfolio with AOS scroll animations. Black / green / gold / white theme.

## Run it locally

1. Install Node.js (LTS version) from https://nodejs.org/ if you don't have it.
2. Unzip this project, open the folder in VS Code.
3. In the terminal, inside the project folder:
   npm install
   npm run dev
4. Open the local URL it prints (usually http://localhost:5173).

## Where things live

- src/App.jsx — page assembled from sections
- src/components/ — one file per section (Hero, About, Skills, Projects, Contact) + matching .css
- src/assets/anas.jpg — your photo, used in the Hero
- src/index.css — design tokens (colors, fonts) — change values here to retheme the whole site

## To edit content

- Your name/bio: src/components/Hero.jsx and About.jsx
- Skills list: src/components/Skills.jsx (the GROUPS array)
- Projects: src/components/Projects.jsx (the PROJECTS array)
- Email / GitHub / LinkedIn links: src/components/Contact.jsx

## Deploy for free

Easiest option: Vercel (vercel.com) or Netlify (netlify.com) — connect your GitHub repo and it deploys automatically on every push.
