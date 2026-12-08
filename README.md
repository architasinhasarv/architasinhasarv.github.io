# Archita Sinha — Backend Developer Portfolio

Production-ready developer portfolio for **Archita Sinha** (Backend Developer | Golang Engineer | Microservices Specialist), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Mermaid, React Hook Form, and Zod.

## Key Features

- **Dark Engineering Aesthetic**: Dark navy/obsidian palette, subtle glassmorphism, electric-blue and purple accents, and accessible typography (`Inter`, `Space Grotesk`, `JetBrains Mono`).
- **Complete Portfolio Sections**: Hero with illustrative backend topology & tech ticker, About Me with career timeline, Experience timeline, interactive Technical Skills, 9-Project Showcase with dedicated case-study routes, System Architecture diagrams (7 general engineering concepts), live GitHub integration, ATS-friendly Resume preview & PDF download, and validated Contact form with `mailto:` fallback.
- **Centralized Content Configuration**: All profile details, contact placeholders, experience, skills, projects, and architecture diagrams live in `src/data/`.
- **Accessibility & Performance**: Reduced-motion support, keyboard-accessible navigation, semantic HTML, lazy-loaded secondary routes, `robots.txt`, `sitemap.xml`, and `vercel.json`.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck
npm run lint

# Production build
npm run build

# Preview production build
npm run preview
```

## Configuration

Copy `.env.example` to `.env.local` and set your public details:

```env
VITE_GITHUB_USERNAME=your-github-username
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-profile
VITE_CONTACT_PHONE=+91-XXXXXXXXXX
VITE_SITE_URL=https://architasinha.vercel.app
```

See [CONTENT_UPDATE_GUIDE.md](./CONTENT_UPDATE_GUIDE.md) for instructions on updating project details, skills, and the PDF resume.
