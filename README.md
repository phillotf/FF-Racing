# FF Race Helper

An offline race-helper web app for a Flying Fifteen. It runs in Chrome on an Android phone or tablet and uses GPS, plus the compass and tilt sensors when the device has them.

**App address:** https://phillotf.github.io/FF-Racing/

## Install
1. Open the address above in Chrome and allow **precise** location.
2. Choose **⋮ → Install app** (or **Add to Home screen**).
3. Open it once on Wi‑Fi. After that it works offline.

## Updating
After editing any file, change `VERSION` in `sw.js`. Open the app on Wi‑Fi, then close and reopen it.

## Using it
- **Pre-race:** tap **I'M AT A BUOY**, then the buoy number (1–9) and its colour. Buoys stay saved until you clear them. Set the course order with **COURSE ✎ SET**.
- **Start line:** on the Marks tab tap **PIN END** and **BOAT END** as you pass each end.
- **Start:** the Start tab is just the countdown. The Race screen shows the countdown, distance to the line and time to burn.
- **Race:** the big box tells you what to do now (tack, pinching/footing, steer to the buoy). Below it are distance, speed, time left and VMG, then heading, heel, wind angle and tack count. Swipe left or right to go round numbers → map → compass.
- **Setup:** race type (timed or pursuit), wind, target angles, compass alignment, heel zero, sensor check.
