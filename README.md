# MahaVruksha Realty and Developers

Website for www.mahavruksha.com. Your Trust, Our Commitment.

- Phone: +91-9980802017
- Email: mahavruksha.contact@gmail.com

## Files
- `index.html`: the whole website (HTML, CSS and JavaScript in one file).
- `CNAME`: tells GitHub Pages to serve the site on www.mahavruksha.com.
- `firestore.rules`: database rules. Everyone can read properties, only the admin email can write.
- `FIREBASE-SETUP.md`: step-by-step setup for Firebase, GitHub Pages and GoDaddy DNS.

## How it works
- Hosted on GitHub Pages. Properties are stored in Firebase Firestore (free plan).
- Admin page: `/#admin`. Login uses Firebase Authentication (email and password).
- Photos are resized in the browser and stored with each property.

## Notes
- The Firebase config in `index.html` is public by design. Access is protected by the Firestore rules.
- Never put passwords in this repository.
