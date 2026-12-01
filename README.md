# Shrabantika Dhole — portfolio

A single-page portfolio: plain HTML, Tailwind CSS (CDN), one stylesheet and
one script. No build step.

```text
index.html                 the page
css/style.css              custom styles and animations
js/data.js                 all editable content: roles, skills, work gallery, education
js/main.js                 rendering, filters, lightbox, GSAP animations
images/                    profile photo, favicon
work/                      gallery images (full + thumb) and the two report PDFs
Shrabantika-Dhole-Resume.pdf
```

## Run

Double-click `index.html`, or serve the folder with any static server.
Tailwind and GSAP load from CDNs, so the page needs internet access.

## Edit content

Text in the hero, about and contact sections lives in `index.html`.
Everything that repeats (experience, skills, gallery, education) is in
`js/data.js`. To add a piece of work, drop the image into `work/` and add an
entry to the `work` array with a `thumb` and `full` path.

## Deploy

Any static host works: Vercel (import the repo, framework "Other"), Netlify,
GitHub Pages or cPanel.
