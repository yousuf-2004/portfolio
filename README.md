# Yousuf Ibrahim Portfolio

A personal portfolio website for Yousuf Ibrahim, a software engineer and competitive programmer. It's a fast, dependency-free single page with a cyberpunk "hacker HUD" design, a boot sequence, glitch and decrypt effects, and a fully responsive layout.

## Overview

This project showcases:
- Personal introduction and background
- Education and experience sections
- Project highlights
- Skills and competitive programming profile
- Contact details and resume link

Highlights:
- Scroll-reveal animations, animated counters, typing effect and an animated rating chart
- Animated network-node background, scanlines and terminal-style sections
- Respects `prefers-reduced-motion`
- Responsive from phones to wide desktops, with a mobile menu

All CSS and JavaScript is embedded in `index.html`; the portrait lives in `assets/`.

## Project Structure

```text
.
├── index.html
├── assets/
│   ├── yousuf-headshot.jpg   (hero photo — falls back to yousuf-ibrahim.jpg if missing)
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
