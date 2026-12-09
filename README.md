# Narayanan E — Personal Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-00f0ff?style=flat-square)

A modern, responsive personal portfolio website for **Narayanan E**, an **Electronics & Communication Engineering (ECE)** graduate specializing in **C Programming**, **Python**, and **Embedded Systems**.

Designed with a high-contrast hardware-and-software aesthetic, interactive Canvas circuit visuals, custom SVG technical diagrams, and seamless responsiveness across desktop, tablet, and mobile screens.

---

## Purpose

This portfolio serves as a unified showcase for recruiters, engineering teams, and collaborators to explore:

- **Career Objective & Education** (B.E. ECE, CGPA 7.93 at Erode Sengunthar Engineering College)
- **Technical Skills & Engineering Tools** (C, Python, Embedded Systems, SQL, VS Code, GitHub, Keil, Proteus)
- **Flagship Projects** spanning full-stack Python/Django systems and real-time microcontroller hardware control
- **Co-Curriculum & Workshops** (SRM TRP National Conference paper presentation & IIT Madras Cloud Computing workshop)
- **Direct Resume Download & Instant Contact** via WhatsApp, Email, LinkedIn, and GitHub

---

## Technologies & Tools Used

- **Markup & Styling:** HTML5, CSS3 (Grid, Flexbox, CSS Custom Properties, `backdrop-filter` glassmorphism, responsive media queries)
- **Interactivity:** Vanilla JavaScript (ES6+), `IntersectionObserver` API, HTML5 `<canvas>` particle network
- **Graphics & Icons:** Custom inline SVGs (architecture & oscilloscope banners), [Font Awesome 6.5.1](https://fontawesome.com/)
- **Typography:** [Google Fonts](https://fonts.google.com/) — `Space Grotesk`, `Inter`, `JetBrains Mono`

---

## Key Features

- **Unified Desktop & Mobile Experience:** Fluid `clamp()` scaling, `minmax(0, 1fr)` grid layout guards, and a slide-down mobile navigation drawer with backdrop and `Escape`-key support.
- **Interactive Circuit Canvas & Spotlight Cards:** GPU-friendly animated node network background (`#circuit-bg`) with pointer-reactive glassmorphic spotlight borders and `prefers-reduced-motion` support.
- **Holographic Hero HUD:** Dual counter-rotating orbital rings around the portrait, role typing animation, telemetry summary strip, and one-click **Download Resume** (`Narayanan Resume !.pdf`).
- **Custom SVG Project Showcases:**
  - *A Smart QR-Based Hostel Leave and Gate Pass Management System* (Django, SQL, multi-role approvals, QR verification)
  - *Embedded Based-Power Apparatus Monitoring And Control System* (Microcontroller, sensors & relays, real-time voltage/current/power control)
- **WhatsApp Direct Contact & Quick Prompts:** One-tap prompt templates (*Job / Internship*, *Embedded Project*, *Python / Django*) that pre-fill and launch WhatsApp (`wa.me/917812881224`), plus one-click copy buttons with toast notifications and an Email action with clipboard fallback.

---

## Project Folder Structure

```text
Portfolio/
├── index.html               # Semantic portfolio markup & inline SVG project graphics
├── style.css                # Responsive design system, glassmorphism & animations
├── script.js                # Circuit canvas, spotlight cards, nav drawer & WhatsApp form
├── nryn.jpg                 # Hero portrait image
├── Deyy !.jpg               # Profile section portrait image
├── Narayanan Resume !.pdf   # Downloadable updated resume PDF
├── .gitignore               # OS, editor, and environment ignores
└── README.md                # Project documentation
```

---

## Local Setup & Running Locally

This is a zero-dependency static web project—no package installation or build step is required.

### 1. Clone the Repository

```bash
git clone https://github.com/nrYn-12/Portfolio.git
cd Portfolio
```

### 2. Run a Local Development Server

Using **Python 3** (recommended):

```bash
python -m http.server 5500
```

Or using **Node.js**:

```bash
npx serve -l 5500 .
```

Then open **`http://localhost:5500`** in your browser (or **`http://<your-local-ip>:5500`** to preview on a mobile phone on the same Wi-Fi network).

---

## Building & Deployment

Because the site uses pure HTML, CSS, and JavaScript with static assets in the repository root, **no build command is needed** (publish directory: `.`).

### GitHub Pages
1. Open the repository **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.

### Netlify / Vercel
- **Build command:** *(leave empty)*
- **Publish / Output directory:** `.` (root)

---

## Links & Contact

- **GitHub Repository:** https://github.com/nrYn-12/Portfolio
- **GitHub Profile:** https://github.com/nrYn-12
- **LinkedIn:** https://www.linkedin.com/in/narayanan-e-a85b79430
- **Email:** narayanan1217@gmail.com

---

*Built with care by **Narayanan E** — Tiruvannamalai, Tamil Nadu.*
