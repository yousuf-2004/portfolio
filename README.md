# Yousuf Ibrahim Portfolio

A personal portfolio website for Yousuf Ibrahim, a software engineer and competitive programmer. It's a fast, dependency-free single page in an editorial "Monolith" style: an orange-and-milk palette balanced 60/30/10, sections laid out like layers of rock, and a light/dark toggle.

## Overview

This project showcases:
- Personal introduction and background
- Toolkit, projects (EventHive API, BookHive, CP archive) and competitive programming record
- Live chess ratings from Chess.com and Lichess
- Leadership timeline, education, contact details and resume link

Design:
- **Palette (60/30/10):** milk `#FBF6EC` as the dominant surface, warm ink `#231A14` as the secondary, and orange `#F26B1D` only as the accent. Dark mode swaps the first two.
- **Type:** Moara for display and Athelas for text, with Playfair Display and Crimson Pro from Google Fonts as stand-ins where those fonts are not installed. To serve the real fonts, add licensed `.woff2` files with `@font-face` rules named `Moara` and `Athelas`.
- Light/dark toggle that remembers the visitor's choice and follows the system setting by default
- Scroll reveals and count-up numbers that respect `prefers-reduced-motion`
- Responsive from phones to wide desktops, with a mobile menu

All CSS and JavaScript is embedded in `index.html`; the portrait lives in `assets/`.

## Project Structure

```text
.
├── index.html
├── assets/
│   ├── yousuf-headshot.jpg   (hero photo)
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
