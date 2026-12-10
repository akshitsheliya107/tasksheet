# Keka attendance fetcher

This Chrome/Edge extension reads the visible punch times for today's date from
your logged-in Keka Attendance Log and returns them directly to the TimeTracker
Keka Timer. It does not send attendance data to a server.

## Install manually

1. Open `chrome://extensions` in Chrome, `edge://extensions` in Edge, or
   `brave://extensions` in Brave.
2. Turn on **Developer mode**.
3. Download and extract the extension ZIP. Select the extracted folder that
   contains `manifest.json`; do not select the ZIP itself.
4. Choose **Load unpacked**.
5. Reload any already-open Keka and TimeTracker tabs.

## Share with users

The app serves the extension archive from
`/downloads/keka-attendance-extension.zip`. Deploy the website to make the
download link available to users. They install it manually using the steps
above; a browser store listing is not used.

## Release updates

After changing extension code, rebuild the ZIP with the files in this folder at
the ZIP root (so `manifest.json` is at the root), replace
`public/downloads/keka-attendance-extension.zip`, and deploy the website again.
Tell users to download the new ZIP, remove the old unpacked extension, and load
the newly extracted folder. Unpacked extensions do not auto-update. Website app
changes only need a website deploy unless the extension files also changed.

The extension currently supports both `update-dai-dyo-lyo.netlify.app` and
`upadate-dai-dyo-lyo.netlify.app`, plus local development on `localhost` and
`127.0.0.1`. If the production app origin changes, add it to `host_permissions`
and the app content-script `matches` in `manifest.json`, and to
`PRODUCTION_APP_ORIGINS` in `background.js` before creating the new archive.

The extension reads visible punch times in the user's logged-in Keka tab and
passes them to the TimeTracker page in that same browser. Attendance times are
not uploaded to the TimeTracker server by this extension. Users must allow the
extension to run on both the Keka page and the TimeTracker app page.

## Use

1. In Keka, open **Attendance → Attendance Log**, select today's record, and
   open its log/details so the punch timestamps are visible.
2. Keep that Keka page open in one tab.
3. In TimeTracker, open **Keka Timer** and click **Fetch Keka Times**.

If today's date and punch times are not visible together in the Keka page,
the extension reports that it could not find them rather than filling
potentially incorrect times. Close duplicate Keka Attendance tabs if asked.

If the extension cannot communicate with the app, check that the app's exact
hostname is listed in both the `host_permissions` and app `matches` entries in
`manifest.json`, and in `PRODUCTION_APP_ORIGINS` in `background.js`. After
changing these files, rebuild and reinstall the extension ZIP.
