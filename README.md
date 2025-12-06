# The Handi Story — Static Restaurant Website

LOCAL DEPLOYMENT: https://thehandistory2.netlify.app/ 

Brief: A fast, responsive multi-page static website that showcases a restaurant's menu, gallery, contact information and third-party ordering links. The site uses Tailwind CSS for utility-first styling and vanilla JavaScript for lightweight client-side interactivity.

Problem: Provide a production-ready, easy-to-maintain web presence for a restaurant without a backend.

Solution: A static, data-driven site where menu data is stored in a local JSON file and UI behavior (dark mode, mobile menu, gallery filters, smooth scrolling) is implemented with a single `js/main.js` file.

Tech stack
- HTML5
- Tailwind CSS (CLI + PostCSS + Autoprefixer)
- Vanilla JavaScript
- Font Awesome and Google Fonts

**Features**
- Responsive multi-page site: `index.html`, `menu.html`, `order-online.html`, `gallery.html`, `contact.html`
- Dark mode toggle with preference persisted to `localStorage`
- Mobile hamburger menu (toggle `#mobile-menu` via `#mobile-menu-button`)
- Menu category selector (`#menu-category-select`) with smooth scrolling to page sections
- Data-driven special dishes: loads `handi_menu_clean.json` and renders biryani specials into `#special-dishes`
- Gallery with client-side filtering by `data-category` buttons
- Scroll-triggered animations implemented with `IntersectionObserver` (efficient and non-blocking)
- Embedded Google Maps iframe on the Contact page
- External order links to Swiggy and Zomato
- Tailwind build/watch script: `npm run build:css`

Installation + Local deployment

Prerequisites
- `Node.js` (recommended v14+)
- `npm` (bundled with Node)

Install and build Tailwind (PowerShell):

```powershell
cd <project-folder>
npm install
npm run build:css
```

Notes:
- `npm run build:css` uses the Tailwind CLI to compile `css/input.css` to `css/styles.css` and runs in watch mode. The project does not include a built-in HTTP dev server; open `index.html` directly in a browser or serve the folder with a static server.

LOCAL DEPLOYMENT: https://thehandistory2.netlify.app/  

Usage
- Start Tailwind build/watch:

```powershell
npm run build:css
```

- View the site:
  - Open `index.html` in your browser, or run any static file server that serves the project root.

Quick verification / tests
- Dark mode: Click the toggle with id `dark-mode-toggle`. Preference saved in `localStorage.theme`.
- Mobile nav: Click the button `#mobile-menu-button` to toggle `#mobile-menu`'s visibility.
- Menu navigation: On `menu.html` select a category in `#menu-category-select` — the page should smooth-scroll to the corresponding section id (for example `#veg-starters`).
- Special dishes: On `index.html` the `#special-dishes` container is populated from `handi_menu_clean.json` (it targets items with ids `jointBiryani`, `chicken65Biryani`, `gunturChickenBiryani`). If the JSON fails to load, the UI displays a fallback message and logs an error to the console.
- Gallery filters: On `gallery.html`, click the filter buttons to show/hide `.gallery-item` elements by their `data-category`.

Expected inputs / outputs
- Input: Browser requests local static files; `js/main.js` fetches `handi_menu_clean.json` via a relative HTTP/FS request when served.
- Output: Rendered HTML pages with menu cards, images, animations and interactive UI. If `handi_menu_clean.json` is unavailable, the special-dishes area shows an error message.

Project structure

- `contact.html`
- `gallery.html`
- `handi_menu_clean.json`
- `index.html`
- `menu.html`
- `order-online.html`
- `package.json`
- `README.md`
- `tailwind.config.js`
- `assets/`
  - `logo.jpg` (referenced by `index.html`)
- `css/`
  - `input.css` (Tailwind input)
  - `styles.css` (generated output)
- `images/`
  - `logo/` (logo assets)
  - `menu/` (menu item images used in pages)
- `js/`
  - `main.js` (mobile menu, dark mode, animations, JSON loading)

Why this project matters
- Performance: Utility-first Tailwind build minimizes shipped CSS; CSS is generated only when you run the Tailwind CLI.
- Scalability: Menu content is separated into `handi_menu_clean.json`, enabling content updates without editing templates.
- Architecture decisions: Static site reduces runtime complexity and hosting cost; vanilla JS minimizes dependencies and attack surface.
- Correctness & robustness: JSON fetch includes error handling and fallback UI; `IntersectionObserver` avoids costly scroll handlers.
- Modularity: UI behaviors are centralized in `js/main.js`, keeping HTML declarative and easier to maintain.

Resume-Ready Highlights
- Built a responsive, multi-page static website using Tailwind CSS and vanilla JavaScript.
- Implemented a data-driven menu loader that consumes local JSON to render menu cards dynamically.
- Engineered accessible UI interactions: persistent dark mode, mobile-friendly navigation and smooth-scrolling category navigation.
- Optimized runtime animations using `IntersectionObserver` to improve perceived performance.
- Integrated third-party embeds and links (Google Maps, Swiggy, Zomato) for production-ready ordering and contact flows.

Prerequisites (concise)
- Node.js >= 14 (for running Tailwind CLI)
- npm (latest LTS recommended)
- No environment variables required for local static usage

If you want, I can also add a minimal `start` script that serves the folder via a lightweight static server (e.g., `npx http-server`), and set the `LOCAL DEPLOYMENT` port accordingly.
