# FF Race – NEWEST

Test version of the race helper, next to the older one so both can be compared on the water.

- **Newest:** https://phillotf.github.io/FF-Racing/newest/ (shows a black **NEW** label at the top)
- **Older version:** https://phillotf.github.io/FF-Racing/

The two versions keep separate buoys, settings and races. The first time you open this one it copies your setup from the older version on the same phone. Later, use **Setup → Data → Copy buoys, line & course from the old version**.

## What changed (version 27, 26 Dec 2026)
1. TACK NOW / GYBE NOW no longer goes off close to a buoy, in a turn, or just after a rounding, and is silent outside a race.
2. Start and Gun now ask first when a race is running.
3. When GPS is lost for more than 5 s the numbers are hidden and it says GPS LOST; a stuck GPS is restarted.
4. New layout for a phone on its side; small phones and tablets no longer squash the numbers.
5. The forecast is never taken from an old copy, and shows the time of the forecast itself.
6. The gyroscope axes are read the way browsers report them (turning, not rolling).
7. Wind is learned only from close-hauled sailing on a beat, not from reaches.
8. Changing a buoy's colour leaves it where it is; moving it is a separate button; Undo.
9. A buoy counts when you go round the outside of it (up to about 60 m) and head for the next one, not when you pass near it.
10. Finish buttons on the numbers page too; the finish is detected upwind and downwind, coming from the last buoy.
11. Over-the-line warning only in the last minute, with a beep, and OVER EARLY? after the gun.

Removed: PINCHING, FOOTING, TOO HIGH, TOO LOW, NO-GO and AUTO wind, because they relied on a wind direction the app cannot measure. Instead the big box shows LIFTED / HEADED / STEADY against your own average heading on that tack over the last 8 minutes. The map stays.

## Updating
After editing any file here, change the version in `newest/sw.js`.
