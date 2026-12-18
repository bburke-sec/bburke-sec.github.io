# Brandon Burke | Cybersecurity Portfolio

A personal cybersecurity portfolio website built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies beyond Font Awesome and Google Fonts.

## Overview

This portfolio showcases my work as a Master of Science graduate in Cybersecurity from Old Dominion University, with a focus on penetration testing, SOC operations, and network security. The site is designed around a dark hacker terminal theme — monospace fonts, green/cyan glow effects, and a subtle scanline overlay to reflect the cybersecurity aesthetic.

## Sections

- **About** — Professional bio and quick-stats sidebar
- **Resume** — Tabbed view of education, experience, skills, and certifications
- **Projects** — Three security projects: a Docker homelab with an OpenWRT router, a Python C2 server, and Metasploit exploitation labs
- **Skills & Tools** — Categorised tags covering security tools, languages, concepts, and platforms
- **Certifications** — Cards for CompTIA Security+ and the Certificate in Homeland Security from Old Dominion University, plus a planned CompTIA CySA+
- **Labs** — Documented coursework labs: malware analysis, pfSense firewall configuration, a Snort and Splunk detection pipeline, and network forensics with Wireshark
- **Contact** — Direct links to email and GitHub

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- Google Fonts — JetBrains Mono, Fira Code
- Font Awesome 6 icons
- No build tools or frameworks required — drop `index.html` in a browser and it works

## Features

- Fully responsive (mobile + desktop)
- Typing animation on hero name
- Tab-switching resume system
- Smooth scroll with active nav tracking
- CSS glow effects and scanline overlay
- Downloadable CV
- Zero external JavaScript dependencies

## Project Structure

```
.
├── index.html                  Page content
├── assets/
│   ├── css/                    One stylesheet per section
│   │   ├── variables.css       Colors, fonts, and theme values
│   │   ├── base.css            Reset and global styles
│   │   ├── components.css      Shared elements such as tags and cursor
│   │   ├── navigation.css
│   │   ├── hero.css
│   │   ├── about.css
│   │   ├── resume.css
│   │   ├── projects.css
│   │   ├── skills.css
│   │   ├── certifications.css
│   │   ├── labs.css
│   │   ├── contact.css
│   │   ├── footer.css
│   │   └── responsive.css      Mobile and tablet breakpoints
│   ├── js/
│   │   ├── navigation.js       Active nav highlighting and mobile menu
│   │   ├── resume-tabs.js      Resume tab switching
│   │   └── typing-effect.js    Hero name typing animation
│   ├── images/                 profile.jpg
│   └── docs/                   Brandon_Burke_CV.pdf
├── .gitignore
└── README.md
```

## Live Demo

> https://bburke-sec.github.io

---

## How to Use

```bash
git clone https://github.com/bburke-sec/bburke-sec.github.io.git
cd bburke-sec.github.io
# Open index.html in your browser — that's it.
```

---
*Built by Brandon Burke — Hampton Roads, Virginia*
