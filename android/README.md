# Android app

`build.sh` packs `../app` into a signed APK (see its header for what it needs).

## Turning on login (mobile number + OTP)

1. In the [Firebase console](https://console.firebase.google.com) create a project and move it to the Blaze plan (SMS are charged).
2. Authentication > Sign-in method: enable **Phone**.
3. Authentication > Settings: under **SMS region policy** allow India; under **Authorized domains** add `narayanishila.com` and `appassets.androidplatform.net` (the address the bundled pages use inside the app).
4. Firestore Database: create it (production mode, `asia-south1`) and paste `../firebase/firestore.rules` into Rules.
5. Project settings > Your apps: add a **Web** app and copy its config into `../app/config.js`. Then rebuild the APK.
