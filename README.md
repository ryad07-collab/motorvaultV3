# MOTORVAULT V3

A responsive, dark editorial automotive magazine concept built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — homepage (must stay at the project root)
- `stories.html` — journal with working category filters, search and save buttons
- `reviews.html` — editorial concept reviews
- `about.html` — project information
- `assets/css/style.css` — shared design system and responsive layout
- `assets/js/main.js` — navigation, search panel, journal filters and saved stories

## Run locally
Open `index.html` in a browser. For best results, use a simple local development server, but no build step or package installation is required.

## Deploy to Cloudflare
Upload/commit every file and folder to the root of the GitHub repository connected to your Cloudflare deployment. Keep `index.html` at the repository root. The current static asset configuration should point to the directory containing `index.html` and the `assets` folder.

## Learning notes
- HTML defines the page structure and content.
- CSS controls the visual design, spacing, typography and responsive behavior.
- JavaScript adds interactions such as the mobile menu, search overlay, journal filtering and save buttons.
- Saved stories use browser localStorage on the visitor's device only.
- The review and story text is sample editorial content. The site does not provide real vehicle testing, commerce, subscriptions or a working contact backend.
- Photos are loaded from Unsplash image URLs and therefore require an internet connection.
