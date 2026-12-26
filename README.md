# اكتشف مصادر الطاقة المتجددة في المملكة | 2030 Tracker

Mishkat Interactive Center's interactive map of the Kingdom's renewable energy projects, rebuilt in Arabic from KAPSARC's Saudi Renewables Tracker (rights to the data: KAPSARC).

## One link for every device
https://sultanmuhanna98.github.io/2030-Tracker/

It opens the right version by itself:
- Phones, tablets and computers get the visitor version (`mobile.html`).
- A large touch screen with no mouse gets the exhibit version (`screen.html`).
- To be certain on the exhibit screen, open it once as `https://sultanmuhanna98.github.io/2030-Tracker/?v=screen`. That device remembers the choice, even from the plain link. `?v=mobile` picks the visitor version, `?v=auto` forgets the choice.

## Files
| File | What it is |
|---|---|
| `index.html` | the one link: picks the version for the device |
| `mobile.html` | the visitor version, for phones, tablets and computers |
| `screen.html` | the exhibit screen version: idle reset after 90 seconds, touch-to-start screen, larger two-player layouts |
| `race/` | the Sun and Wind Race, opened by the «سباق الطاقة» challenge |
| `config.js` | the Google Sheet link for the visitor log (Apps Script web app, ends with `/exec`) |
| `film_ar.mp4`, `film_en.mp4` | the short film for VIP visits |
| `bgm.mp3`, `music.mp3` | background music and film music |
| `souvenir.html` | the souvenir page a visitor opens from the QR code |

## Visitor data
Each visit is sent to the Google Sheet in `config.js` when it ends (90-second reset on the exhibit screen, leaving the page on a phone). Rows wait on the device when there is no internet and go out later.

## Updating
Replace a file in this repository and commit to `main`. The site updates within a few minutes; reload with Ctrl+F5 if the old version still shows.
