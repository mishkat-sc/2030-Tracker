# اكتشف مصادر الطاقة المتجددة في المملكة | 2030 Tracker

Mishkat Interactive Center's interactive map of the Kingdom's renewable energy projects, rebuilt in Arabic from KAPSARC's Saudi Renewables Tracker (rights to the data: KAPSARC).

## One link for every device
https://mishkat-sc.github.io/2030-Tracker/

It opens the right version by itself:
- Phones and tablets get the phone version (`mobile.html`).
- Computers get the wide version (`screen.html?desktop`): the exhibit layout without the 90-second reset, the offline saving and the on-screen keyboard. A computer that opens `mobile.html` directly is sent there too. A browser window 900 pixels wide or less gets the phone version.
- A large touch screen with no mouse gets the exhibit version (`screen.html`).
- To be certain on the exhibit screen, open it once as `https://mishkat-sc.github.io/2030-Tracker/?v=screen`. That device remembers the choice, even from the plain link. `?v=mobile` picks the phone version, `?v=auto` forgets the choice.

## Files
| File | What it is |
|---|---|
| `index.html` | the one link: picks the version for the device |
| `mobile.html` | the visitor version for phones and tablets |
| `screen.html` | the wide layout: with `?desktop` for computers, without it the exhibit screen version: idle reset after 90 seconds, touch-to-start screen, larger two-player layouts |
| `race/` | the Sun and Wind Race, opened by the «سباق الطاقة» challenge |
| `config.js` | the Google Sheet link for the visitor log (Apps Script web app, ends with `/exec`) |
| `film_ar.mp4`, `film_en.mp4` | the short film for VIP visits, full HD (exhibit screen) |
| `film_ar_m.mp4`, `film_en_m.mp4` | the same film, lighter (720p) so it starts quickly on phones |
| `sw.js`, `offline.js`, `offline.json` | offline mode (see below) |
| `bgm.mp3`, `music.mp3` | background music, and the music of the old film (no longer loaded) |
| `fonts/` | IBM Plex Sans Arabic, served from here instead of Google Fonts |
| `tests/` | checks to run before an update: `node tests/run.js` |
| `MAINTENANCE.md` | exhibit computer setup, visitor report code, updating, going back |
| `souvenir.html` | the souvenir page a visitor opens from the QR code |

## Visitor data
Each visit is sent to the Google Sheet in `config.js` when it ends (90-second reset on the exhibit screen, leaving the page on a phone or computer). A computer is logged as `phone`, as before. Rows wait on the device when there is no internet and go out later.

## Offline on the exhibit screen
The exhibit version remembers that its device is the exhibit screen, and saves the whole site on its device (about 67 MB) the first time it opens with internet. A small note in the corner shows the progress and then «جاهز للعمل دون إنترنت». After that the screen keeps working with no internet, the race and the film included; visits are kept on the device and sent to the sheet when the internet is back.
- Open it once with internet and wait for «جاهز للعمل دون إنترنت» before you rely on it offline. Use the same browser every time (Chrome or Edge), not a private window.
- With internet, every opening checks for newer files quietly, so updates still arrive.
- Phones save only what they open, so a second visit to the race is faster; they don't download the whole site.

## Updating
After adding or removing files, run `python3 make_offline.py . mobile.html 'film_*_m.mp4' souvenir.html` so `offline.json` lists them (changed files need nothing).

Replace a file in this repository and commit to `main`. The site updates within a few minutes; reload with Ctrl+F5 if the old version still shows.
