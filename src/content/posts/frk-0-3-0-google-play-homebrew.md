---
title: "frk 0.3.0: Google Play Publishing and a Homebrew Install"
description: "frk 0.3.0 takes a verified Flutter release to Google Play, keeps signing keys and secrets in one private store, and installs on a Mac with Homebrew."
pubDate: 2026-12-24T05:00:00Z
heroImage: "../../assets/products/frk/frk-social-preview.png"
tags:
  - "flutter"
  - "release engineering"
  - "google play"
  - "open source"
---

When we [introduced frk](/news/introducing-frk/), we said its next job was getting a finished release into a store. Version 0.3.0 does that for Google Play. It also gives your signing keys and passwords one private home, checks your machine more thoroughly, and installs on an Apple silicon Mac with a single Homebrew command:

```sh
brew install repasscloud/tap/frk
```

If you're new here: frk, short for Flutter Release Kit, is a free, open-source command-line tool that builds, signs, verifies and releases Flutter apps the same way in every app. It runs on your own machine. There's no frk account, no cloud service and no telemetry.

## Publishing is its own step

frk has always drawn a line between making a release and sending it somewhere. That line hasn't moved. `frk build` and `frk release` still never contact a store. When you're ready, you run a separate command, `frk publish google`, and it only does what you asked.

A first upload looks like this:

```sh
frk publish google auth validate      # can this service account read the app?
frk publish google check              # what does Google Play still need?
frk publish google upload --dry-run   # show the plan, change nothing
frk publish google upload             # send it to the internal track
```

The upload starts with `frk verify`, so a release folder that no longer matches its checksums never leaves your machine. Once the bundle is up, frk compares its SHA-256 and version code with what Google received before it commits the change. If anything doesn't match, the edit is thrown away.

Large bundles go up in 8 MiB pieces. If your connection drops, frk picks up from what Google already has. Running the same upload twice is safe too: a version that's already on the track is reported, not sent again.

## From testing to production

Most releases don't go straight to everyone. They go to a testing track, then to a small share of users, then to the rest. frk covers each of those moves:

- **`frk publish google promote`** moves a tested release from one track to another, with its release notes.
- **`frk publish google rollout`** raises, halts, resumes or completes a staged rollout.
- **`frk publish google tracks`** shows what's on each track and whether it's in review or published.

After each change, frk reads the track back and tells you if it differs from what it sent.

Production gets extra care. frk asks you to type the application ID, or to pass `--confirm-production`. A general `--yes` isn't enough. It also won't cancel changes that are already in review unless you tell it to.

## Your store listing, in files

Store listings tend to live in a web form that nobody can review. With 0.3.0, you can keep yours beside the code:

```sh
frk publish google listing pull    # copy the listing into store/
frk publish google listing diff    # compare your files with Google Play
frk publish google listing apply   # send only what changed
```

That covers titles, descriptions, the video link, contact details and the default language. frk checks Google's length limits before sending anything. If somebody changed a value in Play Console since your last pull, frk keeps their change. If the same text was edited in both places, it stops and lets you decide.

## What a tool can't do for you

Some Google Play tasks can't be done through its official API: the content rating, the data safety form, the ads declaration and the target audience, among others. They're easy to forget until a release is blocked.

`frk publish google check` lists what's still needed. It works offline, using your project and your own record of the tasks you've completed. It never answers a declaration for you. Those are statements you make about your app, so they stay with you.

## One place for keys and secrets

Signing material tends to spread: a keystore in one folder, a password in another, a certificate on somebody's old laptop. frk now has a single store, at `~/.config/frk/` on macOS and Linux, laid out the same way on every machine and kept outside your repositories.

`frk keys status` lists every keystore, certificate, provisioning profile and service-account key in it, with its owner, fingerprint and expiry date. `frk doctor` warns you when a team certificate or profile has 30 days or less left.

Passwords can stay in the macOS keychain or the Linux Secret Service. `frk secrets` saves and checks them without printing them or putting them on a command line. Support for the Windows Credential Manager is planned for 0.5.0.

### Coming from 0.2

Upgrading doesn't change your keys or settings, and setups made with 0.2 keep working. When you're ready, `frk migrate` copies them into the new store. It checks every copy, by checksum and then by opening the key, before it switches over. Your originals stay where they are, and frk never deletes a keystore.

## A more useful doctor

`frk doctor` used to check frk's own needs. Now it also checks whether your computer can build your app's targets. On a Mac that means Xcode is installed, selected and has had its licence accepted, the right iOS platform is there, and CocoaPods runs if your app uses it. For Android, it checks the SDK licence.

Each problem comes with the command that fixes it. frk doesn't run those fixes for you, because they need administrator rights or your agreement to a licence.

## Ways to install

| Your computer | How to install frk |
| --- | --- |
| Mac with Apple silicon | `brew install repasscloud/tap/frk` |
| Windows, Linux or any Mac | `dart pub global activate flutter_release_kit` |
| Linux, without Dart | A standalone build from [GitHub Releases ↗](https://github.com/repasscloud/flutter-release-kit/releases/tag/v0.3.0) |

The Homebrew version is signed, notarised by Apple and doesn't need the Dart SDK. It's one of five packages in [our Homebrew tap](/products/homebrew/).

## What's next

Signed releases cover Android, the web and Linux today. Quick builds work on all six Flutter targets, but signed releases for iOS, macOS and Windows are still in progress. On Windows, the release process hasn't been tested from end to end yet.

App Store Connect is the focus of 0.4.0. The groundwork is already here: `frk publish apple auth validate` checks that your API key works, without changing anything.

The [frk product page](/products/frk/) has the full feature list and a quick start, the [release notes](/products/frk/release-notes/) cover every change, and the [publishing guide ↗](https://github.com/repasscloud/flutter-release-kit/blob/main/doc/publishing.md) walks through setting up a Google Play service account. If something doesn't work the way you expect, please [open an issue ↗](https://github.com/repasscloud/flutter-release-kit/issues).

*Flutter and Dart are trademarks of Google LLC. frk is not endorsed by or affiliated with Google LLC.*
