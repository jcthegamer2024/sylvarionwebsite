# Sylvarion Website

This is the website for Sylvarion, a Minecraft Java city-building and roleplay server. It is a small static site: Webpack assembles the pages from shared templates, named content sections, and JSON data.

## Finding your way around

| To change | Edit |
| --- | --- |
| Homepage headline, hero, or featured places | `src/pages/home/` |
| Joining instructions and city life | `src/pages/start-guide/` |
| Server information and the layout of the staff roster | `src/pages/information/` |
| Transport highlights and options | `src/pages/transport/` |
| Donation page | `src/pages/donate/index.ejs` |
| A staff member, bio, flag, banner, or social link | The team's JSON file in `src/content/staff/` |
| Server address, Minecraft version, or Discord invite | `src/content/server.json` |
| Navigation, footer, or shared Copy IP button | `src/partials/` |
| Shared document layout and script version | `src/layouts/site.ejs` |
| Page titles and output routes | `webpack.common.js` |
| Styles, themes, and local fonts | `css/` |
| Navigation, theme toggle, Copy IP, or staff dialog behaviour | `js/features/` |
| Screenshots, flags, staff images, and social icons | `img/` |

Each page's `index.ejs` lists its sections in display order. Plain `.html` files contain markup you can edit directly. Files ending in `.ejs` contain HTML with template expressions that Webpack evaluates during the build. Follow nearby examples when editing a value or including a section.

The main navigation links to Home, Start Guide, Information, Transport, SylvMaps, and Donate. SylvMaps opens the live external map. The shared header uses the current route to mark the active link.

## The look and feel

The site should feel like an invitation into the city itself. In-game screenshots are the main visual material; clear, bold type and open spacing give them room to stand out. Keep borders and decorative effects restrained, and write useful, direct copy.

The palette comes from Sylvarion's branding: gold `#eca609` for primary actions, cyan `#24aae1` for details such as the active navigation underline, and navy `#254091` for accents in light mode. Shared color variables live in `css/style.css`. Inter is hosted locally and used throughout the interface.

Each page pairs a full-width in-game image with an inset, frosted navigation bar. The bar stays pinned as you scroll and tucks away after a pause, while remaining available near the top, on hover, and for keyboard users. The mobile menu has a solid background so its links remain easy to read. Dark and light themes share the same visual language, with colors adjusted for comfortable contrast.

On the homepage, the “BUILD, EXPLORE,” / “CREATE.” headline leads without an introductory label. Copy IP sits with Discord, and the version line follows the buttons. The feature area starts with Start Guide and the Sylvarion Eye image, followed by Landmarks and Transport. Keep the Eye image at its natural proportions.

## Staff profiles

Open `main-staff.json`, `developers.json`, or `builders.json` in `src/content/staff/` and find the member by name. The order of entries controls the roster order within each team. Each entry needs a `name`, `role`, and `avatar` path. Use the existing role labels so cards pick up the corresponding rank colours.

- Add an optional `flag` with a two-letter `code` matching an SVG under `img/flags/` and a `country` name for the tooltip and alt text.
- Add a `profile` only when the member has opted in. Put the approved bio in `profile.bio` as an array with one string per paragraph. Omit `profile` for a roster-only card.
- Add `profile.banner` with a path such as `/img/staff/example-banner.png` when an approved banner is available.
- Add `profile.links` for supplied social URLs. Each link has a visible `label`, an `icon` ID from `img/social-icons.svg`, and a `url`. Follow an existing entry such as Sealing99 for the full format.

The shared `staff-card.ejs` template builds each card and its optional profile. Use it for changes to the markup of every card. The dialog reuses the member's avatar, flag, role, and rank colour.

## Working on the site

Keep the established copy and link destinations unless the change calls for an update. Use the existing screenshots and assets. Check visual changes on desktop and mobile in both themes, and check keyboard access and reduced motion for interactive changes.

Edit the sources in the table above. The build regenerates `dist/` with the static pages and assets that GitHub Pages serves.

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
