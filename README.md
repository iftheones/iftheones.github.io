<div align="center">

<a href="https://iftheones.github.io">
  <img src=".github/assets/banner.svg" alt="Tao Fang — Personal Homepage" width="100%">
</a>

<br/>

<a href="https://iftheones.github.io"><img alt="Live Site" src="https://img.shields.io/badge/Live-iftheones.github.io-011F5B?style=flat-square&logo=githubpages&logoColor=white"></a>
<img alt="Jekyll" src="https://img.shields.io/badge/Jekyll-4.3-990000?style=flat-square&logo=jekyll&logoColor=white">
<a href="https://github.com/iftheones/anxun-intelligence"><img alt="Anxun Intelligence" src="https://img.shields.io/badge/Project-anxun--intelligence-011F5B?style=flat-square&logo=github"></a>
<a href="https://github.com/iftheones/kelin"><img alt="Near Science Kelin" src="https://img.shields.io/badge/Project-kelin-011F5B?style=flat-square&logo=github"></a>
<a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-990000?style=flat-square"></a>

</div>

## Overview

Source repository for **[iftheones.github.io](https://iftheones.github.io)**, the personal engineering and research homepage of **Tao Fang** (M.S. in Artificial Intelligence at the Institute of Artificial Intelligence, Xiamen University; B.Eng. in Software Engineering at Jiangxi Normal University).

| Page | Route | Content |
| :--- | :--- | :--- |
| **About Me** | `/` | Bio, featured open-source systems (`Anxun Intelligence` & `Near Science / Kelin`), technical stack, education & experience timeline, publications, and news |
| **Projects** | `/projects/` | Deep-dive system architectures, 5-Agent A2A & MCP guardrails, sliding-window OT rules, Haversine K-Means++ clustering, and MAD statistical verification |
| **Publications** | `/publications/` | Peer-reviewed journal publication (*IEEE GRSL*), national invention patent, and scholarships |

## Design

- **Default dark mode** (`#14141A` canvas, `#1C1C22` elevated cards) with a smooth manual light-mode toggle remembered across visits.
- **Two-tier liquid-glass sticky header** featuring the Xiamen University seal and native Flexbox wordmark alongside slash-separated primary navigation.
- **Interactive architecture & workbench lightbox** for inspecting full-resolution system diagrams and operational screenshots.
- **Living scroll-progress timeline** and `IntersectionObserver` scroll-reveal cards built with plain HTML, CSS, and vanilla JavaScript on top of Jekyll.

## Local Preview & Deployment

- **Zero-dependency Node.js preview** (no local Ruby setup required):
  ```bash
  node scripts/preview.mjs
  # Serves http://127.0.0.1:4000
  ```
- **Standard Jekyll build**:
  ```bash
  bundle install
  bundle exec jekyll serve --livereload
  ```
- **Deployment**: Automatically compiled and deployed via GitHub Actions (`.github/workflows/jekyll-gh-pages.yml`) on every push to `main`.

## License

Code is released under the [MIT License](LICENSE). Content © Tao Fang (`@iftheones`).
