# Mobile portfolio

Live: https://sayed-mobile-portfolio.web.app

A single-page freelance portfolio for Sayed Shalan: Flutter and native Android apps built end to end
and shipped to Google Play and the App Store.

Static site: plain HTML, CSS and a small script. No build step.

## Structure

- `index.html` — the whole page
- `assets/styles.css` — design tokens, layout, responsive rules
- `assets/main.js` — screenshot lightbox and scroll reveal
- `assets/favicon.svg`
- `media/` — screenshots from the shipped apps and the portrait

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

```bash
npx firebase-tools deploy --only hosting
```

## Notes on content

- Release dates in the work section are the "Released on" dates from each app's Google Play listing
  (checked 14 December 2026): Vidume 27 Oct 2022, SoumTech 1 Apr 2023, Rfah 18 Jun 2025.
- Screenshots are taken from the shipped apps and their store listings.
