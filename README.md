# Sylvarion Website

This is the website for Sylvarion, a Minecraft Java city-building and roleplay server. It is a small static site: each section has its own HTML page, with shared styles and a little JavaScript for interactive features.

## Finding your way around

| Location | What you'll find |
| --- | --- |
| `index.html` | Homepage, server address, and featured places to explore |
| `start-guide/index.html` | How to get started on the server |
| `information/index.html` | Server details and the staff roster |
| `transport/index.html` | Transport information |
| `donate/index.html` | Ways to support the server |
| `css/style.css` | Site-wide visual styles, layouts, and light and dark themes |
| `css/fonts/` | Locally hosted Inter font files |
| `js/app.js` | Theme toggle, navigation, Copy IP feedback, and staff profiles |
| `img/` | Screenshots, branding, icons, flags, and staff images |
| `img/staff/` | Staff avatars and profile banners |
| `img/social-icons.svg` | Icons shared by the footer and staff profiles |
| `webpack*.js` | Settings for local development and production builds |
| `dist/` | Built website files, generated from the source files above |

The main navigation links to Home, Start Guide, Information, Transport, SylvMaps, and Donate. SylvMaps opens the live external map. The header and footer appear across all five pages, while each page has its own content and active navigation link.

## The look and feel

The site should feel like an invitation into the city itself. In-game screenshots are the main visual material; clear, bold type and open spacing give them room to stand out. Keep borders and decorative effects restrained, and write useful, direct copy.

The palette comes from Sylvarion's branding: gold `#eca609` for primary actions, cyan `#24aae1` for details such as the active navigation underline, and navy `#254091` for accents in light mode. Shared color variables live in `css/style.css`. Inter is hosted locally and used throughout the interface.

Each page pairs a full-width in-game image with an inset, frosted navigation bar. The bar stays pinned as you scroll and tucks away after a pause, while remaining available near the top, on hover, and for keyboard users. The mobile menu has a solid background so its links remain easy to read. Dark and light themes share the same visual language, with colors adjusted for comfortable contrast.

On the homepage, the “BUILD, EXPLORE,” / “CREATE.” headline leads without an introductory label. Copy IP sits with Discord, and the version line follows the buttons. The feature area starts with Start Guide and the Sylvarion Eye image, followed by Landmarks and Transport. Keep the Eye image at its natural proportions.

## Staff profiles

Staff profiles live with the roster in `information/index.html`. Only members with an approved profile have an expandable card. A profile can include a bio, social links, and an optional banner; staff flags are shown when a country has been provided. Profile images and flags are kept with the other local assets under `img/`.

The dialog reuses the member's roster details and rank color. Keep names readable over banners in both themes, and make sure links remain clear and usable on small screens. The shared social icon sprite is `img/social-icons.svg`.

## Working on the site

Edit the page you are changing, or update `css/style.css` and `js/app.js` for behavior and styling used across the site. Update the source files rather than editing `dist/` directly; the build regenerates that folder. When changing the shared header or footer, make the same update on all five pages and preserve each page's current navigation state.

Keep the established copy and link destinations unless a change calls for an update. Prefer the existing screenshots and assets, and consider how a change reads at both desktop and mobile sizes in both themes. Controls should remain accessible to keyboard users, and motion should respect the visitor's reduced-motion preference.

### Run it locally

Install dependencies and start the development server:

```sh
npm install
npm start
```

To make a production build:

```sh
npm run build
```

The generated site is in `dist/`. You can preview it with:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Then visit `http://127.0.0.1:4173/` in your browser.

## Publishing

GitHub Pages deploys the site when changes are pushed to `main`. The workflow builds the production files from the project sources, so there is no need to commit generated output as a separate manual step.
