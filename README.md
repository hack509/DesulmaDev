# Jhonsley Desulma — Portfolio

Personal portfolio built with **React 18, TypeScript and Vite 8**. Plain CSS with design tokens, no UI framework.

Live: https://desulma-dev.vercel.app

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:5173 |
| `npm run build` | Type-check (`tsc`) and production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint (TypeScript + React hooks rules) |
| `npm run test:e2e` | Playwright end-to-end and axe accessibility tests (desktop + mobile) |
| `npm test` | Lint, then e2e tests |

First-time test setup: `npx playwright install chromium`.

## Editing content

All professional content lives in `src/data/`. Components never hard-code it.

| File | Content |
| --- | --- |
| `profile.ts` | Name, headline, roles, About texts, contact details, social links, CV path, navigation |
| `experience.ts` | Experience timeline |
| `projects.ts` | Projects: status, links, screenshots, features, filter categories |
| `skills.ts` | Skill groups |
| `education.ts` | Education |
| `certifications.ts` | Certifications. Set `verifyUrl` only with an official verification link. |

- **CV**: replace `public/cv/Jhonsley-Desulma-CV.pdf` and keep the same file name.
- **Project screenshots**: add a WebP to `src/assets/images/projects/` and import it in `projects.ts`. Projects without a screenshot get a neutral illustrated cover.
- **Organization logos**: set `logo` on an experience. Without it, a monogram is shown.
- **Site URL**: if the domain changes, update `profile.siteUrl`, `index.html` (canonical, Open Graph, JSON-LD), `public/robots.txt` and `public/sitemap.xml`.

## Contact form

The form sends a real request. By default it posts to [FormSubmit](https://formsubmit.co) for the email address in `profile.ts`. **The first message triggers a confirmation email to that address: click the link once to activate delivery.**

To use another provider (for example Formspree), set `VITE_CONTACT_ENDPOINT` (see `.env.example`). Any endpoint that accepts a JSON POST works.

Spam protection: a honeypot field, a minimum time before the form can be submitted, a 30 s cooldown between messages, and length and format validation.

## Deployment

**Vercel (current):** framework preset *Vite*, build command `npm run build`, output directory `dist`. Each push to `main` deploys.

**GitHub Pages (project site):** build with the repository sub-path, then publish `dist/`:

```bash
BASE_PATH=/DesulmaDev/ npm run build
```

## Structure

```
src/
  components/   layout/ (Header, Footer, ThemeToggle), ui/ (Button, Badges, Icon, SectionHeading),
                chatbot/ (lazy-loaded assistant), ProjectDialog, ProjectCover
  sections/     Hero, About, Experience, Projects, Skills, Certifications, Education, Contact
  data/         all content (see above)
  hooks/        useTheme, useActiveSection, useScrolled, useReveal, useTypewriter, useReducedMotion
  lib/          scroll helper, contact validation + submission
  styles/       tokens.css (design tokens), base, components, layout, sections
  types/        shared TypeScript types
tests/          Playwright e2e + axe accessibility
public/         CV, favicon, OG image, robots.txt, sitemap.xml
```
