# اكتشف مصادر الطاقة المتجددة في المملكة | 2030 Tracker

Mishkat Interactive Center's interactive map of the Kingdom's renewable energy projects, rebuilt in Arabic from KAPSARC's Saudi Renewables Tracker (rights to the data: KAPSARC).

## Addresses (GitHub Pages)
- Exhibit screen: https://sultanmuhanna98.github.io/2030-Tracker/screen.html
- Phones: https://sultanmuhanna98.github.io/2030-Tracker/mobile.html
- Main page: https://sultanmuhanna98.github.io/2030-Tracker/

## Files
| File | What it is |
|---|---|
| `index.html`, `mobile.html`, `screen.html` | the tracker (same app; `screen.html` is the exhibit screen version) |
| `race/` | the Sun and Wind Race, opened by the «سباق الطاقة» challenge |
| `config.js` | the Google Sheet link for the visitor log (Apps Script web app, ends with `/exec`) |
| `film_ar.mp4`, `film_en.mp4` | the short film for VIP visits |
| `bgm.mp3`, `music.mp3` | background music and film music |
| `souvenir.html` | the souvenir page a visitor opens from the QR code |

## Visitor data
Each visit is sent to the Google Sheet in `config.js` when it ends (90-second reset on the exhibit screen, leaving the page on a phone). Rows wait on the device when there is no internet and go out later.

## Updating
Replace a file in this repository and commit to `main`. The site updates within a few minutes; reload with Ctrl+F5 if the old version still shows.
