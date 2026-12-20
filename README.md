# Yousuf Ibrahim Portfolio

A personal portfolio website for Yousuf Ibrahim, a software engineer and competitive programmer. It's a fast, dependency-free single page: the hero is a live, full-screen motion-graphics sequence, and each project section acts out the problem it solves, then the fix.

## Overview

This project showcases:
- Personal introduction and background
- Toolkit, projects (EventHive API, BookHive, CP archive) and competitive programming record
- Live chess ratings from Chess.com and Lichess
- Leadership timeline, education, contact details and resume link

Design:
- **Palette:** black `#000000`, violet `#7D39EB`, lime `#C6FF33` and white `#FFFFFF`. Lime always marks a fix, violet is the brand colour, and one coral (`#D7264F` / `#FF5C7A`) marks a problem.
- **Type:** Bricolage Grotesque (condensed) for headings, IBM Plex Sans for text, JetBrains Mono only inside code scenes, all from Google Fonts.
- **Animated hero:** the first screen is a live motion sequence built with GSAP (self-hosted in `assets/gsap.min.js`). The name builds in letter by letter, then five chapters loop: City (Chattogram's hills and sun), Streak (a staircase counting to 471 days), EventHive (one seat sold twice, then sold once behind a row lock), BookHive (scattered books snapping onto shelves) and Archive (six judges flying into one folder that counts to 829). Each chapter wipes in its own ground colour, and the text and buttons follow it. A chapter bar lets visitors jump to any chapter or pause; it pauses off screen and, with reduced motion, shows still frames instead of playing.
- **Problem → fix scenes:** each project has an animated stage that plays the problem first, then the fix:
  - EventHive API: two people book the last seat; without a row lock it oversells, with `SELECT … FOR UPDATE` the second request waits and gets "sold out".
  - BookHive: books scattered across apps are sorted onto Read, Wishlist and Borrowed shelves with a reading chart.
  - CP Archive: solutions spread across six judges are gathered into one repository (829+).
  - TypeScript Fundamentals: a runtime `TypeError` in JavaScript versus the same bug flagged by the type checker.
  Visitors can switch between "Without the fix" and "With the fix" or replay.
- Light/dark toggle that remembers the visitor's choice and follows the system setting by default
- Every animation respects `prefers-reduced-motion` (the end state is shown instead)
- Responsive from phones to wide desktops, with a mobile menu

All CSS and JavaScript is embedded in `index.html`; images and the GSAP library live in `assets/`.


## Project Structure

```text
.
├── index.html
├── assets/
│   ├── gsap.min.js           (animation library for the hero)
│   ├── yousuf-headshot.jpg   (hero avatar)
│   └── yousuf-ibrahim.jpg
├── LICENSE
├── README.md
└── .gitignore (if present in your repository)
```

## Run locally

Because this is a static HTML site, you can open it directly in a browser:

```bash
# From the project directory
open index.html
```

Or serve it locally with a simple HTTP server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Customize

Edit `index.html` to update:
- Name and title
- Bio and statement
- Education and experience
- Projects and links
- Contact information
- Resume: add `Yousuf_Ibrahim_Resume.pdf` to the project root and the "Résumé" buttons appear automatically

## Deployment

This project can be deployed easily on:
- GitHub Pages
- Netlify
- Vercel
- any static hosting provider

For GitHub Pages, publish the repository root or the project folder as a static site.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## Author

Yousuf Ibrahim

## Contact

- Email: yousufibrahim8710@gmail.com
- GitHub: https://github.com/yousuf-2004
- LinkedIn: https://www.linkedin.com/in/yousufibrahim-175735231
