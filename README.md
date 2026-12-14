# MahaVruksha Realty and Developers

Website for www.mahavruksha.com. Your Trust, Our Commitment.

- Phone: +91-9980802017
- Email: mahavruksha.contact@gmail.com

## Files you upload
- `index.html`: the home page and the whole main website (HTML, CSS and JavaScript in one file):
  property search, Group Deals, the Vruksha Mitra property guide, About us, and the Admin page.
- `project.js` and `project.css`: how every project page and locality page looks and works.
- `areas.js`: the Bengaluru localities, and `MV_SITE_CITY`, the city the website shows
  (now "Bengaluru"; set it to "" to show every city again; Admin always sees every listing).
- `firebase-config.js`: the Firebase project settings the website reads.
- `404.html`: shown for unknown addresses; also shows a project or locality whose page is not built yet.
- Logo and pictures: `logo-mark.svg` (header), `logo-mark-dark.svg` (header in dark mode),
  `favicon.svg` (browser tab), `apple-touch-icon.png` (phone home screen),
  `og-image.jpg` (picture shown when the home page link is shared), `assets/` (home page banner photos).
- `marketing_*/`: project photos and floor plans used by the listings.
- `.github/`: the automatic page builder (see below).

## Made by GitHub, don't upload
- `projects/`, `localities/` and `sitemap.xml` are built from the live listings by
  GitHub Actions ("Build project pages"), twice a day and right after you upload
  `project.js`, `project.css` or `areas.js`. It also removes pages of projects that are no longer shown.
- `CNAME` (on GitHub only): tells GitHub Pages to serve the site on www.mahavruksha.com. Never delete it.

## How it works
- Hosted on GitHub Pages. Properties are stored in Firebase Firestore (free plan).
- Admin page: `/#admin` (link at the bottom of the page). Login uses Firebase Authentication.
- Database rules and setup notes are kept outside this folder.

## Notes
- The Firebase config in `firebase-config.js` is public by design. Access is protected by the Firestore rules.
- Never put passwords in this repository.
