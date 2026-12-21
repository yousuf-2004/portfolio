# Yousuf Ibrahim, portfolio

Personal site of Yousuf Ibrahim, CSE student at International Islamic University Chittagong (IIUC).

**Concept: "Under load".** Every project is shown as problem → fix: a small animated scene plays what goes wrong without the fix, then what happens with it.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Motion for React, Lenis smooth scrolling, Lucide icons. Fonts are self-hosted through Fontsource: Bricolage Grotesque, IBM Plex Sans and JetBrains Mono.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build to dist/
npm run preview    # serve the built site
```

## Structure

```
src/
  data/        profile, skills, projects, journey   ← all content lives here
  components/  Nav, Hero, About, Skills, Work, Journey, OffKeyboard, Contact, Footer,
               Cursor, SmoothScroll, RevealText, SectionHead, CodeBlock, BrandIcons
  scenes/      EventHiveScene, BookHiveScene, SkinScene, SceneFrame
  hooks/       useScene (timed problem → fix steps), useActiveSection
  styles.css   theme tokens (dark default, light option) and Tailwind setup
public/        headshots, and the résumé PDF if you add one
```

Content rules: every skill links to the repository that proves it, and nothing is listed without a source. To add a résumé, put `Yousuf_Ibrahim_Resume.pdf` in `public/`. The download button appears on its own.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. One-time setup: **Settings → Pages → Source: GitHub Actions**.

Paths are relative (`base: './'`), so the same build also works on Netlify, Vercel or a custom domain.

## Accessibility and motion

- Respects `prefers-reduced-motion`: reveals are skipped, scenes show their final frame, and smooth scrolling and the cursor ring turn off.
- Keyboard focus is visible, with a skip link. Tested with axe-core (WCAG 2 A/AA) in both themes.
- Animations use transform and opacity only.
