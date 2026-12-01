# Akar download counts

`downloads.csv` is written once a day, just after midnight India time, by the "Download counts" job in this repo (`.github/workflows/download-counts.yml` on main). It reads the download count of every file in this repo's GitHub Releases.

Columns:
- **day**: the India date the row is for.
- **release**: the release's tag (`win-…` for Windows, `android-…` for Android).
- **file**: the file in that release.
- **total**: all downloads of that file so far.
- **that_day**: downloads since the previous row for that file. A file's first row has all its downloads so far.

What's counted: every download from the page's buttons, repeat downloads and bots. Akar's in-app updates count too once latest.json and phone.json point to the releases (not yet on 1 Dec 2026). It is not a count of people.

Notes:
- 1 Dec 2026: the releases started (win-0.19.4, android-0.19.5, about 20:30 India time). The APK's first download was Claude's own check.
- This branch isn't part of the website, which is published from main.
