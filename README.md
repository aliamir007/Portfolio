# Ali Amir — Developer Portfolio

A clean, responsive personal portfolio showcasing my full-stack projects, skills and experience. Built with React, Vite and Tailwind CSS in an emerald, white and tangerine theme.

**Live site:** _add your Vercel link here_

## Featured Projects

| Project | What it is | Stack |
| --- | --- | --- |
| **CareerFit** | AI recruitment platform that parses resumes and ranks candidates with Google Gemini | React, Node.js, Express, MongoDB, Gemini |
| **Cognivo** | AI interview system with LLM-generated questions across 5 stages and 4-category scoring | React, TypeScript, Supabase, Ollama, Gemini |
| **Bank Account Management System** | Banking API with secure transfers and rule-based fraud detection | Node.js, Express, MongoDB, JWT |
| **MediBook** | Hospital appointment system with patient, doctor and admin roles | React, Node.js, Express, MongoDB |
| **Bug Hunter** | Four-round debugging competition platform with live leaderboard | Next.js, TypeScript, Supabase, PostgreSQL |

Smaller projects: Flight Ticket System, ShopSphere (e-commerce UI) and Weather App.

## Features

- Responsive layout for mobile, tablet and desktop
- Data-driven content: edit one file to update everything
- Project cards with tech stack, GitHub and live demo links
- Downloadable resume and contact section
- Fast, lightweight build (no UI library dependencies)

## Tech Stack

React 18 · Vite · Tailwind CSS 4 · JavaScript (ES6+)

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/aliamir007/<repo-name>.git
cd <repo-name>

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Build for production
npm run build
```

The site runs at `http://localhost:5173` in development.

## Customizing

All content lives in **`src/data.js`**:

- `profile`: name, intro, about text, email and social links
- `projects`: featured projects (title, summary, stack, `github`, `live`)
- `moreProjects`: smaller GitHub projects
- `skills`: grouped skills

Replace `public/Ali_Amir_Resume.pdf` to update the downloadable resume. Layout and styling are in `src/App.jsx` and `src/index.css`.

## Deployment

Import the repository into [Vercel](https://vercel.com). It detects Vite automatically (build command `npm run build`, output directory `dist`).

## Contact

**Ali Amir** — Full-Stack (MERN) Developer, Karachi, Pakistan

- Email: ali.amirafaq007@gmail.com
- GitHub: [aliamir007](https://github.com/aliamir007)
- LinkedIn: [Ali Amir](https://linkedin.com/in/ali-amir-5b3156263)
