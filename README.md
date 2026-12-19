# FF Race Helper

An offline race-helper web app for a Flying Fifteen, built for the Lenovo Tab M9. It uses GPS only, so no compass is needed.

## Put it on the tablet (GitHub Pages)
1. Create a new GitHub repository, for example `ff-race`.
2. Upload all the files from this folder: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png` and `icon-512.png`.
3. In the repository, go to **Settings → Pages → Branch: main / root → Save**.
4. On the tablet, open `https://<your-username>.github.io/ff-race/` in Chrome.
5. Allow location access and choose **Precise**.
6. Choose **⋮ → Add to Home screen** (or **Install app**).
7. Open it once while you're on Wi‑Fi. After that it works offline.

## Updating
After you edit any file, change `VERSION` in `sw.js` (for example `ffrace-v2`). Then open the app twice while online so the tablet picks up the new version.

## Test on land
Go to **Setup → Demo mode**, then **Marks → Load demo marks**, then **Start → Gun now**. A simulated boat will sail the course, tack on the laylines and round the marks.

## Notes
- Speed and course come from the GPS, so they're only reliable while moving (above about 1 knot).
- The app keeps the screen on. If the screen turns off, the browser stops receiving GPS.
- The buoys move every race: press **Marks → New race** before each race and save the marks as you sail past them.
- Race types: **Timed** (default 45 minutes, the course repeats until time is up) or **Pursuit** (your start offset and the race end time are set on the Course tab).
