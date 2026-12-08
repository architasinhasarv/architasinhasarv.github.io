# Deployment Guide (GitHub & Vercel)

## 1. Publish to GitHub

From the project root (`/home/user/Archita/portfolio`):

```bash
git init
git add .
git commit -m "Initial commit: Archita Sinha Backend Developer Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 2. Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
2. Import your GitHub repository.
3. Vercel automatically detects **Vite** via `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - SPA Rewrites: All routes rewrite to `/index.html` so `/projects/:slug` and `/resume` work on direct page refresh.
4. Under **Environment Variables**, optionally configure:
   - `VITE_GITHUB_USERNAME`
   - `VITE_LINKEDIN_URL`
   - `VITE_CONTACT_PHONE`
   - `VITE_SITE_URL`
5. Click **Deploy**.

## 3. Post-Deployment Checks

- Update `public/robots.txt` and `public/sitemap.xml` with your final custom domain if different from `https://architasinha.vercel.app`.
- Verify `/resume/Archita_Sinha_Resume.pdf` downloads cleanly.
- Test `/projects/amai-learning-platform` and `/projects/orblinq` on hard refresh.
