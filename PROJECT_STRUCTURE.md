# Project Structure

```text
portfolio/
├── public/
│   ├── assets/                        # Static public assets
│   ├── resume/
│   │   └── Archita_Sinha_Resume.pdf   # Two-page ATS-friendly PDF resume
│   ├── favicon.ico                    # Legacy favicon
│   ├── favicon.svg                    # Vector favicon
│   ├── robots.txt                     # Search engine crawl rules
│   └── sitemap.xml                    # Route sitemap
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ConfigurableNotice.tsx # Placeholder/config callout banner
│   │   │   ├── MermaidDiagram.tsx     # Dark-themed Mermaid diagram renderer
│   │   │   ├── SectionHeading.tsx     # Consistent section header
│   │   │   └── TechBadge.tsx          # Monospace technology pill
│   │   ├── home/
│   │   │   ├── BackendArchitectureIllustration.tsx
│   │   │   └── TechTicker.tsx
│   │   ├── layout/
│   │   │   ├── BackToTop.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Navbar.tsx
│   │   ├── projects/
│   │   │   └── WorkflowVisualizer.tsx # Step-by-step workflow card (e.g., AMAI)
│   │   └── sections/
│   │       ├── AboutSection.tsx
│   │       ├── ArchitectureSection.tsx
│   │       ├── ContactSection.tsx
│   │       ├── ExperienceSection.tsx
│   │       ├── GitHubSection.tsx
│   │       ├── HeroSection.tsx
│   │       ├── ProjectsSection.tsx
│   │       ├── ResumeSection.tsx
│   │       └── SkillsSection.tsx
│   ├── data/
│   │   ├── architectures.ts           # 7 illustrative backend architecture diagrams
│   │   ├── experience.ts              # NEXTZENMINDS PVT LTD & CBNITS roles
│   │   ├── profile.ts                 # Centralized personal info & placeholders
│   │   ├── projects.ts                # 9 project case studies
│   │   └── skills.ts                  # Categorized technical skills
│   ├── hooks/
│   │   ├── useActiveSection.ts        # Scroll-spy hook for navbar highlighting
│   │   └── useDocumentTitle.ts        # Per-route document title & meta updater
│   ├── lib/
│   │   └── utils.ts                   # Classname helper
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── ResumePage.tsx
│   ├── styles/
│   │   └── index.css                  # Tailwind directives & custom theme classes
│   ├── types/
│   │   └── portfolio.ts               # TypeScript interfaces
│   ├── App.tsx                        # Router & lazy-loaded routes
│   └── main.tsx                       # React entry point
├── .env.example
├── .gitignore
├── CONTENT_UPDATE_GUIDE.md
├── DEPLOYMENT.md
├── index.html
├── package.json
├── postcss.config.js
├── PROJECT_STRUCTURE.md
├── README.md
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```
