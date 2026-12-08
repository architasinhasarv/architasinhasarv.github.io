# Content Update Guide

All portfolio content is centralized in `src/data/` so you can update details without touching UI components.

## 1. Personal Info, Phone, LinkedIn & GitHub

Either set environment variables in `.env.local` (or Vercel dashboard):

- `VITE_GITHUB_USERNAME`
- `VITE_LINKEDIN_URL`
- `VITE_CONTACT_PHONE`

Or edit defaults directly in `src/data/profile.ts`.

## 2. Experience

Edit `src/data/experience.ts` to update roles, dates, responsibilities, or linked projects.

## 3. Technical Skills

Edit `src/data/skills.ts` to add or remove skills or categories.

## 4. Projects & Editable Placeholders

Edit `src/data/projects.ts`. Look for `[Editable Placeholder]` markers—especially in:

- **eSchools Management (`eschools-management`)**: Confirm and add the full backend technology stack, description, and contributions.
- **AMAI – Online Learning Platform (`amai-learning-platform`)**: Confirm and add the backend technology stack.
- **Technical Challenges / Lessons Learned**: Add any additional confirmed, non-confidential engineering takeaways.

## 5. Resume PDF

Replace `public/resume/Archita_Sinha_Resume.pdf` with your finalized PDF (keeping the same filename) or update `resumePath` in `src/data/profile.ts`.
