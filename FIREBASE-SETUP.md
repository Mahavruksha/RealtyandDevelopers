# MahaVruksha website: Firebase setup (free plan, no coding)

You need 3 files from this folder: index.html, firestore.rules, FIREBASE-SETUP.md.
Use the Gmail account mahavruksha.contact@gmail.com for everything below.

## Part A: Create the Firebase project (about 10 minutes)
1. Go to https://console.firebase.google.com and sign in. Click "Create a project".
2. Name it MahaVruksha. Turn Google Analytics OFF. Click "Create project".
3. On the project home page click the web icon `</>`. App nickname: MahaVruksha Web.
   Do NOT tick "Firebase Hosting". Click "Register app".
4. You will see a block called `firebaseConfig`. Copy everything between the curly brackets.
5. Open index.html in Notepad. Near the top of the script find "PASTE YOUR FIREBASE CONFIG HERE".
   Replace each PASTE_... value with the matching value from Firebase. Save the file.
   (This config is not secret. It is safe in a public website.)

## Part B: Database
1. In Firebase, left menu: Build > Firestore Database > Create database.
2. Location: asia-south1 (Mumbai). Choose "Start in production mode". Click Create.
3. Open the "Rules" tab. Delete everything, paste the content of firestore.rules, click Publish.
   This lets everyone read properties, but only mahavruksha.contact@gmail.com can add, edit or delete.

## Part C: Admin login
1. Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save.
2. Open the "Users" tab > Add user. Email: mahavruksha.contact@gmail.com. Password: choose a strong one
   (at least 8 characters, not shared with anyone).
3. Do this BEFORE the site goes public, so nobody else can register that email first.
4. Authentication > Settings > Authorized domains > Add domain: mahavruksha.com and www.mahavruksha.com
   (and mahavruksha.github.io if you use GitHub Pages).

## Part D: Put the site on mahavruksha.com (GitHub Pages, free)
1. Open https://github.com/Mahavruksha/RealtyandDevelopers > Add file > Upload files.
   Upload your edited index.html (and optionally firestore.rules and FIREBASE-SETUP.md). Commit.
2. Repository Settings > Pages > Source: Deploy from a branch > Branch: main, folder / (root) > Save.
3. In the same Pages screen, Custom domain: www.mahavruksha.com > Save. Tick "Enforce HTTPS" when it appears.
4. GoDaddy > My Products > your domain > DNS. Delete any parked/forwarding A record for @ and CNAME for www, then add:
   - A    @    185.199.108.153
   - A    @    185.199.109.153
   - A    @    185.199.110.153
   - A    @    185.199.111.153
   - CNAME  www  mahavruksha.github.io
5. Wait up to a few hours (sometimes a day). Then open https://www.mahavruksha.com

## Part E: Using the admin page
Open https://www.mahavruksha.com/#admin, log in with the admin email and password, then add properties.
Photos are shrunk automatically and stored with the property, so no paid storage is needed.
Keep each photo to one per property.

## Good to know
- Free Firebase limits (50,000 reads and 20,000 writes per day) are far above what a property site needs.
- If you forget the password, use "Forgot password?" on the admin login.
- Never share the admin password in chat or email.

## Group deals (added later)
- When you add a property, tick "Enable group deal" and set the group size (default 3).
- Visitors join from the main page. You see names and phone numbers only in the admin page (Group deals section) and can download a CSV.
- IMPORTANT: after adding this feature, open Firestore Database > Rules, paste the new content of firestore.rules and click Publish again. Without this, visitors cannot join and counts stay at zero.
- Always call the buyers to confirm before sharing their details with a builder.
- Keep firebase-config.js as it is. Only index.html and firestore.rules change when you update the site.

## Vruksha Mitra call-back leads (added later)
- Vruksha Mitra (the property guide on the right of the home page) can now save a call-back request:
  the visitor's name, mobile number, their answers and the areas it suggested.
- IMPORTANT: open Firestore Database > Rules, paste the new content of firestore.rules and click Publish again.
  Without this, call-back requests fail and visitors are told to use WhatsApp instead.
- See the requests in the admin page under "Vruksha Mitra call-back requests". Call each person,
  then click "Mark contacted". "Download CSV" gives you the full list for Excel.
- One request per mobile number per day is accepted, to keep out duplicates and spam.
- Delete leads you no longer need (the privacy policy promises at most 12 months).

## Vruksha Mitra answers: Costs & rules (added later)
- In the chat, customers tap "Costs & rules" to read about stamp duty, GST, khata, approvals, loans,
  RERA, metro lines, TDS and farmland rules. The topics shown match what they are buying
  (for example plot buyers see Approvals and Khata; flat buyers see GST and RERA).
- Keep these answers current: admin page > "Vruksha Mitra answers". Edit any box and click "Save answers".
  Customers see the new text straight away; no file upload needed. The chat shows the "Updated" date.
- Good moments to update: state budget (stamp duty, guidance values), RBI rate changes (home loans),
  new metro line openings, GST council changes.
- IMPORTANT: publish the new firestore.rules again (Firestore Database > Rules > paste > Publish).
- Area prices and growth scores are still in index.html (the AREAS list near "VRUKSHA MITRA"). Review them every few months.

## Project pages and WhatsApp previews (added later)
Every listing has its own page, for example https://www.mahavruksha.com/projects/casagrand-moondance.
Sharing that link on WhatsApp opens only that project and shows a preview with its photo, name and starting price.
Clicking a project card on the home page opens its page.

First upload (one time): upload these with index.html: `project.js`, `project.css`, `404.html`,
`sitemap.xml` and the whole `projects` folder (drag the folder into GitHub's "Upload files" page).

After adding a project, or changing a project's name, price, location or photo:
1. Admin page > "Project pages & WhatsApp previews" > **Download project pages (.zip)**.
2. Unzip it (right-click > Extract All). It has a `projects` folder and `sitemap.xml`.
3. GitHub > your website repository > Add file > Upload files > drag in the `projects` folder and `sitemap.xml` > Commit changes.
4. After 1 to 2 minutes the table in Admin shows "✅ Ready" for every project.

Good to know:
- A new project's link works straight away, even before step 3, but WhatsApp shows the preview only after the upload.
- The page itself always shows the latest price and description from Admin. Only the WhatsApp preview needs the upload.
- WhatsApp remembers a preview for a while. If an old preview still shows after an upload, it updates on its own later.
- A project's link stays the same when you rename it, so links already shared keep working.
- In Admin, each project now has optional boxes for Configurations, Amenities and More photos, shown on its page.

## Project stages and importing listings (added later)
- Project stage in Admin can be: Pre-launch, New launch, Ongoing, Ready to move or Upcoming. Each has its own tab on the home page
  and a coloured badge on the cards and project pages. "Not set" listings show only under Buy.
- Admin > "Import listings from a file" saves many listings at once from a .json file (for example `imports/nambiar-projects.json`).
  Upload the photo folder the file uses (for example `marketing_nambiar`) to GitHub as well.
- Import first, then upload the project pages: a project page shows "no longer listed" while its listing is not in the database.

## Vruksha Mitra AI answers (free Gemini, added later)
When this is on, customers can type any question (also in Kannada, Hindi, Tamil or Telugu) and Google's
Gemini AI answers it using ONLY your Costs & rules answers, the area guide and your listings.
It does not search the internet. It stays on the free Spark plan: no card needed.
If the AI is off, busy or over Google's free daily limit, the old built-in answers are used automatically.

One-time setup (about 15 minutes):
1. Firebase console > Build > **AI Logic** > Get started. Choose **Gemini Developer API** (the free one,
   "no billing required"). Do NOT choose the Vertex / Agent Platform option (that one needs billing).
2. Make a **Fraud Defense** key (formerly reCAPTCHA Enterprise; plain reCAPTCHA v3 is deprecated).
   Free up to 10,000 checks a month with no billing account; the AI uses one check only when a visitor
   asks their first AI question, so this is plenty.
   - Open https://console.cloud.google.com/security/recaptcha?project=mahavruksha-5e73d
     (if asked, click **Enable** for the API; do not add a billing account).
   - **Create key**. Name: MahaVruksha website. Platform: **Website**.
   - Domains: `mahavruksha.com` and `www.mahavruksha.com`.
   - Do NOT turn on "checkbox challenge". Create. Copy the **Key ID** (this is the site key).
3. Firebase console > **App Check** > Apps > MahaVruksha Web > **Fraud Defense (formerly reCAPTCHA Enterprise)**
   > paste the site key > Save. The status changes from "Unregistered" to registered.
   App Check for AI Logic is already enforced on every project (Google switched it on on 2 Nov 2026). Leave it enforced:
   it stops other people from using up your free AI quota.
4. Open `firebase-config.js` and paste the same site key between the quotes of `recaptchaSiteKey`.
5. Upload `index.html` and `firebase-config.js` to GitHub.
6. Publish the new `firestore.rules` (Firestore Database > Rules > paste > Publish). It adds the AI on/off switch.
7. Admin page > "Vruksha Mitra AI answers" > **Turn AI on**.
8. Test: open www.mahavruksha.com, click "Ask Vruksha Mitra" and type
   "what is the registration cost for a 80 lakh flat?". An AI answer ends with "🤖 AI answer".
   If you get the old built-in answer instead, press F12 > Console and look for
   "Vruksha Mitra AI unavailable" to see the reason.

Good to know:
- Keep the Costs & rules answers current: the AI only knows what is written there.
- On Google's free tier, Google may use the chat questions to improve its products. The privacy policy says so,
  and the chat asks customers not to type personal details. Call-back details never go to the AI.
- Each visitor can ask 30 AI questions a day (AI_DAY in index.html). To change the AI model, edit `model`
  in firebase-config.js.
- To stop the AI at any time: Admin page > **Turn AI off**. The chat keeps working with the built-in answers.
