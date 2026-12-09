# Preset Zone Admin — configuration

This first stage implements the responsive admin shell and Firebase email/password authentication. Category CRUD, preset uploads, and download analytics belong to the following stages and are not enabled yet. No sample login or authentication bypass is included.

## Firebase

1. In your Firebase project, register a web app. Copy its web SDK configuration into the matching variables listed in `.env.example`, using Replit's environment settings. Restart the app after updating values because Vite reads these at startup/build time.
2. Enable Email/Password under Firebase Authentication > Sign-in method.
3. Create the administrator account in Firebase Authentication. There is intentionally no public sign-up.
4. In a trusted environment using your own Firebase Admin SDK, set the existing user's custom claims with `setCustomUserClaims(uid, { admin: true })`. Merge any existing claims if needed. Never put a service-account private key in this browser app. Sign out and back in after granting access.
5. Add the app's development domain and, later, its published domain to Firebase Authentication > Settings > Authorized domains.
6. Create the Firestore database. Review and publish the supplied `firestore.rules` in the Firebase Console before using collections. These rules allow only administrators to access `categories` and `preset_packs`; all other access is denied.

The included rules are a proposed admin-only baseline, not deployed automatically. If an existing customer app uses this database, merge the admin policy into its existing rules rather than replacing customer access rules.

Firebase web SDK configuration is public by design. Security comes from verified Firebase authentication, the `admin: true` custom claim, and Firestore security rules—not from hiding the web API key. The app verifies the claim both when signing in and restoring sessions.

## Cloudinary

Set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`. Use an **unsigned** preset and restrict it to intended formats, file sizes, and a dedicated folder. The next stage will use direct uploads for before/after images and raw/auto DNG files.

Do not provide a Cloudinary API secret: it is neither needed nor safe in browser code. An unsigned preset is necessarily visible in a browser and can be reused outside this admin UI; configure strict upload limits in Cloudinary. If stronger upload authorization is needed later, use a server-signed upload design.

Configuration indicators mean the required values exist, not that the remote services have been verified. Live login and uploads require valid configuration and provider setup.
