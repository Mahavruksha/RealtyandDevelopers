# MahaVruksha Realty and Developers

Website for www.mahavruksha.com. Your Trust, Our Commitment.

- Phone: +91-9980802017
- Email: mahavruksha.contact@gmail.com

## Files
- `index.html`: the whole website (HTML, CSS and JavaScript in one file): property search,
  Group Deals, the Vruksha Mitra property guide, and the Admin page.
- `firebase-config.js`: the Firebase project settings the website reads.
- `CNAME`: tells GitHub Pages to serve the site on www.mahavruksha.com.
- Logo files the website uses, kept next to `index.html` (upload them to GitHub with it):
  `logo-mark.svg` (header), `logo-mark-dark.svg` (header in dark mode),
  `favicon.svg` (browser tab), `apple-touch-icon.png` (phone home screen), and
  `og-image.png` (picture shown when the link is shared on WhatsApp or Facebook).
- Project pages (one page per listing, e.g. www.mahavruksha.com/projects/casagrand-moondance):
  - `project.js` and `project.css`: how every project page looks and works (also used by index.html).
  - `projects/<name>.html` and `projects/img/<name>.jpg`: the page files and their WhatsApp preview
    pictures. Made by Admin > "Project pages" > Download project pages. Don't edit them by hand.
  - `404.html`: shown for unknown addresses; also shows a project whose page is not uploaded yet.
  - `sitemap.xml`: list of pages for Google (made with the project pages).
- `firestore.rules`: database rules for properties, group-deal interests and members,
  Vruksha Mitra settings and leads. Only the admin email can change properties and settings.
  Paste these into Firebase (Firestore Database > Rules) whenever they change.
- `FIREBASE-SETUP.md`: step-by-step setup for Firebase, GitHub Pages and GoDaddy DNS.

## How it works
- Hosted on GitHub Pages. Properties are stored in Firebase Firestore (free plan).
- Admin page: `/#admin`. Login uses Firebase Authentication (email and password).
- Photos are resized in the browser and stored with each property.

## Notes
- The Firebase config in `firebase-config.js` is public by design. Access is protected by the Firestore rules.
- Never put passwords in this repository.
