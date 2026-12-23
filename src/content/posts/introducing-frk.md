---
title: "Introducing frk: Repeatable Releases for Flutter Apps"
description: "frk is a free, open-source command-line tool that builds, signs, verifies and releases Flutter apps the same way in every app, from your own machine."
pubDate: 2026-12-19
updatedDate: 2026-12-24
heroImage: "../../assets/products/frk/frk-social-preview.png"
tags:
  - "flutter"
  - "dart"
  - "release engineering"
  - "open source"
---

*Update, 24 December 2026: version 0.3.0 is out, with Google Play publishing and a Homebrew install. [Read what's new](/news/frk-0-3-0-google-play-homebrew/).*

Today we're introducing **frk**, short for Flutter Release Kit. It's a command-line tool that builds, deploys and releases Flutter apps, the same way in every app. It's free, it's open source under the MIT licence, and version 0.2.0 is [on pub.dev ↗](https://pub.dev/packages/flutter_release_kit) now.

```sh
dart pub global activate flutter_release_kit
```

This post covers what frk is, what it's for, and where it's going.

## What frk is

frk is one tool that sits between your Flutter project and a finished release. It runs on your own machine, on macOS, Linux or Windows, using the Flutter you already have (including an FVM-pinned version, if the project uses one). It needs no CI service, no cloud account and no frk account, and it sends no telemetry.

Each app gets a small, committed `release.yaml` that describes it: its name, its release branch, the checks to run, and the targets it ships to. `frk init` writes that file for you by reading the app. Signing keys and passwords never go in it, or anywhere else in the repository.

From there, a release is one command:

```console
$ frk release patch android
```

## What it's for

We build and ship our own Flutter apps: [My Little CRM](/products/my-little-crm/), [Orbit Guard](/products/orbit-guard/) and [Health Journal](/products/health-journal/). Each one goes to more than one platform, and each one needs to be released carefully, every time, by whoever is at the keyboard.

frk is how we do that. It turns a release into a fixed sequence of checks and steps, so a release is something you can repeat, verify and explain later. It's for anyone who ships a Flutter app and wants the same thing: the same commands in every repository, and a release that is either finished and checked, or not made at all.

## What a release looks like

When you run `frk release`, frk works through the same steps in the same order:

1. It checks that you're on the release branch with a clean working tree, and fetches tags.
2. It checks that the new version is higher than the last `vX.Y.Z` tag. You can give a version, or ask for the next `patch`, `minor` or `major`.
3. If the app asks for one, it checks that `CHANGELOG.md` has a section for this version.
4. It opens the signing key before building anything, and matches it against a pinned fingerprint if you set one.
5. It runs `flutter analyze` and `flutter test`.
6. It commits the new version to `pubspec.yaml`. The build number goes up on every build and release, so a store never sees the same one twice.
7. It builds each target.
8. It checks every Android `.aab` and `.apk` for its signer and application ID. A debug-signed build, or one signed by another key, stops the release.
9. It writes `dist/vX.Y.Z/` with the artefacts, a `SHA256SUMS` file, a release record and a JSON manifest.
10. It tags the commit.

Every step before the commit changes nothing. If anything fails after it, or you press Ctrl+C, frk undoes the version commit, removes the release folder and leaves no tag. If a release is killed outright, `frk release --abort` cleans up. Either way, frk stops at the first problem with a message that says what to do next.

What frk doesn't do is push. When a release finishes, it prints the `git push` command and tells you where the files are. Pushing the commit and tag stays your decision.

You can rehearse any release with `--dry-run`: every check runs, and nothing changes.

## Keys, kept out of the repository

Signing is where releases most often go quietly wrong, so frk is strict about it.

`frk keys init android` creates an upload key for one app, stored outside the repository, with its folders set to 700 and its files to 600. You can register an existing key instead. `frk doctor` checks that the key opens, that permissions are right, and when the certificate expires: it warns 180 days ahead and fails once it has expired. `frk doctor --fix` corrects the permissions.

Passwords reach `keytool`, Gradle and bundletool only through environment variables or private temporary files. They never appear on a command line, in frk's output or in a release record.

## The rest of the day

frk isn't only for release day. `frk devices` lists connected phones, emulators and simulators. `frk run "iPhone 17"` boots the simulator if it needs to and runs the app with hot reload. `frk build --deploy "Pixel 9"` makes a quick debug build, installs it and launches it. `frk install v1.0.0 "Pixel 9"` installs the exact release bundle on a device, keeping its data, so you can test what you're about to ship.

Before you upload, `frk verify` re-checks a release folder: its checksums, its manifest, and the signer and application ID of every Android build.

## Where it stands today

Quick builds and deploys work for all six Flutter targets: Android, iOS, macOS, Windows, Linux and the web. Signed, verified releases cover Android (`.aab` for Google Play, `.apk` for sideloading), the web (a `.zip`) and Linux (a `.tar.gz`).

frk runs on macOS, Linux and Windows. Flutter can't cross-compile desktop or Apple targets, so each machine builds its own: a Mac builds Android, web, iOS and macOS. When a target can't be built on the machine you're using, frk says so instead of skipping it.

## Where it's going

The goal for frk is one release process for a Flutter app on every platform it ships to, from the first build to the store, run from your own machine. The next pieces are in progress now, and their progress is open on GitHub:

- **Signed releases for iOS, macOS and Windows**, with the same checks, verification and records that Android releases get today.
- **Publishing to the stores** through a separate, explicit `frk publish` step: Google Play first, then App Store Connect. Every write can be previewed with `--dry-run`, and a release to production asks a second time.
- **A more thorough `frk doctor`**, which checks that Xcode, CocoaPods and the Android SDK licence are ready before a build, and names the command that fixes each problem.

The principles stay the same. Building and releasing stay offline, and reaching a store only ever happens when you ask for it. frk still won't push git for you, and there's still no account and no telemetry.

We'll write about it here when version 0.3.0 is released.

## Try it

Install frk with `dart pub global activate flutter_release_kit`, then run these in your app's folder:

```sh
frk init
frk keys init android
frk doctor
frk release v1.0.0 android --dry-run
```

You'll need Flutter, a JDK 17 or later, the Android SDK build-tools and platform-tools for Android, and Xcode for iOS and macOS.

The [frk product page](/products/frk/) has the full picture, and the [guide on GitHub ↗](https://github.com/repasscloud/flutter-release-kit/blob/main/doc/RELEASING.md) covers machine setup, key backups and Google Play step by step. Issues and pull requests are welcome on the [frk repository ↗](https://github.com/repasscloud/flutter-release-kit).

*Flutter and Dart are trademarks of Google LLC. frk is not endorsed by or affiliated with Google LLC.*
