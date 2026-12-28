# njdigitallabs.github.io

Public website of **NJ Digital Labs**, served by GitHub Pages at
https://njdigitallabs.github.io.

NJ Digital Labs makes small apps and games. Contact: njdigitallabs@gmail.com

## Pages

| File | What it is |
|---|---|
| `index.html` | Company home page and app list |
| `privacy-pragnix.html` | Privacy policy for Pragnix: Logic Puzzles |
| `terms-pragnix.html` | Terms of service for Pragnix: Logic Puzzles |
| `copyright.html` | Copyright notice for the website and all apps |
| `site.js` | Light / dark mode (light is the default, the choice is saved only on the visitor's device) and small popups |
| `styles.css` | Shared styles |
| `gallery.js` | Opens the app screenshots full size in a popup (our own script, no tracking) |
| `favicon.ico`, `apple-touch-icon.png` | NJ Digital Labs icon for browser tabs and phone home screens |
| `og-image.png`, `logo-512.png` | Share preview image and logo used by search engines and link previews |
| `images/` | Pragnix picture (two sizes), screenshots of Block Fit, the Daily Challenge and Shape Fit (light and dark) and the game logos for the home page |
| `robots.txt`, `sitemap.xml` | Search engine rules and page list (app files under `config/` and `levels/` are kept out of search) |
| `404.html` | Page shown for a wrong address (not indexed) |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Files used by the apps

| File | What it is |
|---|---|
| `app-ads.txt` | Authorised ad sellers for the company's apps (IAB standard file) |
| `config/app-config.xml` | Central settings read by the Pragnix app: latest and minimum version, update notices, maintenance switch, content version, ad mode |
| `levels/blockfit/manifest.json`, `manifest.sig`, `*.enc` | Daily Challenge puzzle packs for Pragnix's Block Fit game |

The puzzle packs and their manifest are signed. Do not edit them by hand: any
change makes the app refuse them. They are produced and replaced only by the
app's publishing tools.

## Rules for this repository

- Everything here is public. Never add passwords, keys, tokens, personal names,
  personal addresses or phone numbers.
- No analytics, trackers, cookies, external fonts or third-party scripts. The site
  loads only its own files, so visitors are not tracked.
- When a page is added or changed, add or update it in `sitemap.xml`.
- Keep the `google-site-verification` meta tag in `index.html`: it keeps the site
  verified in Google Search Console (it loads nothing and tracks no one).
- Commits are made as NJ Digital Labs.
- When `config/app-config.xml` changes, raise its `configVersion`.
- Keep the privacy policy and terms in line with what the apps actually do.

## Copyright

&copy; 2026 NJ Digital Labs. All rights reserved. This repository is public only because
the website is served from it. It is not open source: no permission is given to copy or
reuse its files. See https://njdigitallabs.github.io/copyright.html
