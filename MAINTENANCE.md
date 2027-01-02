# Running and maintaining the tracker

## Exhibit computer
1. Open the site once with internet as `https://mishkat-sc.github.io/2030-Tracker/?v=screen` and wait for «جاهز للعمل دون إنترنت».
2. Start the browser in its own kiosk mode, not with F11 or the page's full-screen button. Windows, in a shortcut placed in the Startup folder (`shell:startup`):
   `"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk "https://mishkat-sc.github.io/2030-Tracker/?v=screen" --autoplay-policy=no-user-gesture-required --disable-pinch --overscroll-history-navigation=0 --disable-session-crashed-bubble`
3. Turn off sleep and the screen saver, set Windows Update active hours to the opening hours, and let the computer sign in and start by itself after a power cut.

On the idle screen only, the page reloads itself when a new version is out, every 12 hours, or after a graphics failure. It does not reload during a visit, without internet, or in the page's own full screen.

## Visitor report on the device
The code is not in the public files. Set it once on each device: open `screen.html#pin=YOURCODE` (4 digits or more). The address clears itself and only a one-way hash stays on that device. Then hold the logo for 2.5 seconds, or press Ctrl+Alt+M, and enter the code. Without a code the report stays closed.

## The address inside the QR code
Visitors can no longer edit it. To change it on one device, open the page with `?setup` and use the field in the QR dialog.

## Visitor log
`config.js` holds the Apps Script address. The browser cannot read Google's answer, so a row counts as sent once the request leaves. As a backup the exhibit browser keeps:
- `mk-visit-queue-v1`: visits waiting for internet
- `mk-visit-open-v1`: the running visit, saved every 15 seconds and recovered after a crash or power cut
- `mk-visit-sent-v1`: the last 200 visits sent

To read one: F12, Application, Local storage. If you add a log field, add it to the Apps Script `HEAD` and `row_` in the same order and deploy a new version, or the Sheet drops it. The `ver` field shows which version each device runs; a device still sending an old one needs its browser reloaded.

## Updating
1. Work on a branch. Run `node tests/run.js` (see the top of that file). It blocks every outside address, so test visits never reach the Sheet.
2. If files were added or removed, run the `make_offline.py` line in the README.
3. Merge to `main`. The site updates within minutes; idle exhibit screens pick it up within about 10 minutes more.

`screen.html` and `mobile.html` share one script. Make the same change in both. The race in `race/` is a copy from the Arcade repository: change it there first.

## Going back to the previous version
Revert the merge commit on GitHub (the commit's page or its pull request has a Revert button) and commit to `main`. Exhibit screens return to it by themselves the next time they are idle.

## Every three months
- Compare the projects with the newest KAPSARC release and update the "data to" date on the credits button. Never change a total without its source.
- Check projects whose planned year has passed but that are still marked under construction or development.
- Check that visits from every device reached the Sheet in the last week.
- Unplug the internet on the exhibit computer, restart it, and check that the map, the film and the race open.
