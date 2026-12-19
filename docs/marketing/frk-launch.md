# frk launch: drafts

Drafts only; nothing here has been posted. Every claim is checked against
`repasscloud/flutter-release-kit` `main` and the published 0.2.0. Keep to what
frk is, what it's for and where it's going; no comparisons with other tools.

Links:
- Article: https://repasscloud.com/news/introducing-frk/
- Product page: https://repasscloud.com/products/frk/
- pub.dev: https://pub.dev/packages/flutter_release_kit
- GitHub: https://github.com/repasscloud/flutter-release-kit

Image: `public/img/og-frk.png` (1200x630), or the repo's social preview
(`public/img/frk/frk-social-preview.png`, 1280x640).

## Before posting

- Add the product page to the frk repo: the GitHub "Website" field
  (currently empty) and a link in the README's "More" list. pub.dev picks up
  `homepage:` in `pubspec.yaml` on the next release.

## LinkedIn (RePass Cloud company page)

Today we're releasing frk, a free, open-source command-line tool for releasing
Flutter apps.

frk gives every Flutter app the same release process, run from your own
machine. One command checks the version against the last tag, opens the
signing key, runs your analysis and tests, builds each target, verifies the
signer and application ID of every Android build, and writes a release folder
with checksums and a manifest. If anything fails, it undoes the version commit
and tags nothing. It never pushes, and it has no account and no telemetry.

Version 0.2.0 releases Android, web and Linux builds today. Signed releases
for iOS, macOS and Windows, and an explicit publish step for Google Play and
App Store Connect, are in progress.

We use it to release our own apps. It's MIT-licensed and on pub.dev now.

https://repasscloud.com/news/introducing-frk/

#Flutter #Dart #OpenSource

## X (RePass Cloud)

We've released frk: a free, open-source CLI that builds, signs, verifies and
releases Flutter apps the same way in every app, from your own machine.

dart pub global activate flutter_release_kit

https://repasscloud.com/news/introducing-frk/

## r/FlutterDev

Title: frk: an open-source CLI for checked, repeatable Flutter releases (0.2.0)

Body:

We've been releasing our own Flutter apps with a tool we built, and it's now
open source: frk (Flutter Release Kit), MIT-licensed, on pub.dev.

What a `frk release` does, in order:

1. Checks you're on the release branch with a clean tree, and fetches tags.
2. Checks the version is higher than the last `vX.Y.Z` tag (or works out the
   next `patch`/`minor`/`major`).
3. Optionally checks `CHANGELOG.md` has a section for it.
4. Opens the signing key before building, and matches a pinned fingerprint.
5. Runs `flutter analyze` and `flutter test`.
6. Commits the version; the build number rises on every build.
7. Builds each target.
8. Checks every `.aab`/`.apk` for its signer and application ID.
9. Writes `dist/vX.Y.Z/` with `SHA256SUMS`, a release record and a JSON
   manifest.
10. Tags the commit. It never pushes.

Any failure, or Ctrl+C, undoes the commit and leaves no tag. Keys live outside
the repo (one per app, folders 700/files 600), and passwords never appear on a
command line or in output.

Today: releases for Android, web and Linux; quick builds and deploys for all
six targets. In progress: iOS, macOS and Windows releases, and an explicit,
dry-run-first `frk publish` for Google Play and App Store Connect.

Install: `dart pub global activate flutter_release_kit`

Write-up: https://repasscloud.com/news/introducing-frk/
Source: https://github.com/repasscloud/flutter-release-kit

Feedback and issues welcome.

## Flutter community forum / Discord

frk 0.2.0 is out: an open-source CLI (MIT) that gives every Flutter app the
same checked release process, run locally. Version rules, per-app signing keys
outside the repo, signer and application ID verification for Android builds,
and a release folder with checksums and a manifest. Android, web and Linux
releases today; iOS, macOS, Windows and store publishing are in progress.
https://repasscloud.com/news/introducing-frk/
