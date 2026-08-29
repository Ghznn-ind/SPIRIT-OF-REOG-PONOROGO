# Spirit of Reog Ponorogo

A cinematic, multi-page static website dedicated to preserving and showcasing the cultural heritage of **Reog Ponorogo** — Indonesia's most extraordinary performing art, recognized by UNESCO as an Intangible Cultural Heritage of Humanity in December 2024.

---

## 📖 About the Project

**Spirit of Reog Ponorogo** is a fully responsive digital archive designed for both local and international audiences. It presents the history, characters, stages, and events of Reog Ponorogo through an immersive, visually rich interface — pairing cinematic imagery with bilingual (English / Indonesian) storytelling.

The site is built with pure HTML, CSS, and Vanilla JavaScript (no build tools required), making it lightweight, fast, and easy to run on any device or server.

---

## ✨ Key Features

- **Bilingual Support (EN / ID)** — Toggle between English and Indonesian on every page. Language preference is saved automatically via `localStorage`.
- **Cinematic Design** — Dark-mode aesthetic with gold accents, custom Google Fonts (`Cinzel Decorative`, `Crimson Pro`), smooth micro-animations, and parallax-style hero sections.
- **Scroll-Triggered Animations** — Elements reveal gracefully as the user scrolls, powered by the `IntersectionObserver` API.
- **Fully Responsive** — Optimized layouts for desktop, tablet, and mobile screens using Bootstrap 5.
- **WebP Image Optimization** — All images use the `.webp` format for up to 90% smaller file sizes versus JPEG/PNG, dramatically improving load speed.
- **Lazy Loading** — Non-critical images load only when they enter the viewport.
- **Active Nav Highlighting** — The navigation bar automatically highlights the current active page.
- **Mobile-Friendly Navigation** — The navbar collapses automatically after a link is clicked on mobile.
- **SEO Ready** — Each page includes `<title>`, `<meta description>`, Open Graph tags, and semantic HTML structure.

---

## 📄 Pages

| Page | File | Description |
|------|------|-------------|
| **Home** | `index.html` | Hero section, intro, UNESCO banner, and character gallery. |
| **History** | `pages/history.html` | Origins, legend of Klono Sewandono, Dewi Songgolangit's conditions, and a historical timeline. |
| **Characters** | `pages/character.html` | Overview of the five iconic Reog characters. |
| **Stages** | `pages/stages.html` | A video player and a breakdown of the five performance acts. |
| **Events** | `pages/events.html` | Calendar of annual Reog Ponorogo cultural events. |
| **Singo Barong** | `pages/character_details/singo_barong.html` | Detailed profile of the Singo Barong character. |
| **Klono Sewandono** | `pages/character_details/klono_sewandono.html` | Detailed profile of Prabu Klono Sewandono. |
| **Bujang Ganong** | `pages/character_details/bujang_ganong.html` | Detailed profile of Bujang Ganong. |
| **Jathil** | `pages/character_details/jathil.html` | Detailed profile of the Jathil cavalry dancers. |
| **Warok** | `pages/character_details/warok.html` | Detailed profile of the Warok elders. |

---

## 🗂️ Project Structure

```
SPIRIT-OF-REOG-main/
│
├── index.html                    # Entry point / Homepage
│
├── pages/
│   ├── history.html
│   ├── character.html
│   ├── stages.html
│   ├── events.html
│   └── character_details/
│       ├── singo_barong.html
│       ├── klono_sewandono.html
│       ├── bujang_ganong.html
│       ├── jathil.html
│       └── warok.html
│
└── assets/
    ├── images/                   # All images in .webp & .svg format
    ├── scripts/
    │   └── main.js               # Core JavaScript (navbar, language, animations)
    ├── styles/
    │   ├── style.css             # Global/shared styles
    │   ├── home.css
    │   ├── history.css
    │   ├── character.css
    │   ├── stages.css
    │   └── events.css
    └── videos/
        └── reog-video.mp4        # Reog performance video
```

---

## 🚀 Getting Started

This is a **100% static website** — no Node.js, no build process, and no backend required.

### Option 1: Open Directly in Browser

Simply double-click `index.html` to open it in your default browser.

> ⚠️ **Note:** Some browser security policies may block video playback or local resource loading when opened via `file://`. Option 2 is recommended for the full experience.

### Option 2: Run with a Local Web Server (Recommended)

Any static file server will work. Here are the quickest options:

**Using Python (built-in):**
```bash
# Python 3
python -m http.server 8000
```
Then open your browser and go to: `http://localhost:8000`

**Using Node.js (`npx serve`):**
```bash
npx serve .
```

**Using VS Code:**
Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, then right-click `index.html` and select **"Open with Live Server"**.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3 / Vanilla CSS** | Custom styling and animations |
| **JavaScript (ES6+)** | Interactivity, language toggle, scroll effects |
| **Bootstrap 5.3** | Responsive grid and utility classes |
| **Bootstrap Icons 1.11** | Icon library |
| **Google Fonts** | `Cinzel Decorative`, `Cinzel`, `Crimson Pro` |
| **WebP** | Optimized image format |
| **IntersectionObserver API** | Scroll-triggered reveal animations |

---

## 🌐 Browser Compatibility

| Browser | Support |
|---|---|
| Google Chrome | ✅ Fully Supported |
| Mozilla Firefox | ✅ Fully Supported |
| Microsoft Edge | ✅ Fully Supported |
| Safari (macOS/iOS) | ✅ Fully Supported |
| Opera | ✅ Fully Supported |

---

## 🖼️ Image Assets

All images in `assets/images/` are in **WebP format** for optimal performance. This reduces total image payload by ~80% compared to the original JPEG/PNG sources, while maintaining sharp, high-fidelity visuals.

SVG files (ornament dividers, patterns) are kept as vectors for infinite scalability.

---

## 📜 License

This project is an educational and cultural preservation initiative. All content related to Reog Ponorogo — including legends, history, and cultural descriptions — is based on publicly documented Javanese cultural heritage.

---

## 🙏 Acknowledgements

- **UNESCO** — For the 2024 inscription of Reog Ponorogo on the Representative List of the Intangible Cultural Heritage of Humanity.
- The people and cultural practitioners of **Ponorogo, East Java, Indonesia** — the true keepers of this living tradition.

---

*Built with respect for six centuries of art, myth, and courage.*