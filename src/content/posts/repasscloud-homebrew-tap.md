---
title: "Our Mac Apps and Tools Are Now on Homebrew"
description: "Five RePass Cloud apps and tools now install on a Mac with one Homebrew command each: TeleCue, My Little CRM, frk, CurseDelete 2 and bigdl."
pubDate: 2026-12-24T01:00:00Z
tags:
  - "homebrew"
  - "mac"
  - "command line"
  - "open source"
---

If you use a Mac and spend any time in a terminal, you may well have Homebrew already. It installs software with one command, updates it with another, and cleans up when you're finished. Now it works for ours too.

There are five RePass Cloud packages in our official tap: two Mac apps and three command-line tools. We've also put together [a Homebrew page](/products/homebrew/) that lists each one with its requirements and the command to copy.

## The apps

### TeleCue

```sh
brew install --cask repasscloud/tap/telecue
```

[TeleCue](/products/telecue/) is a teleprompter. It floats above your other apps, so you can put your script right beside the camera and read at your own pace. It needs macOS 14 or later and runs on Apple silicon and Intel Macs. We've written more about [what's new in 0.3.0](/news/telecue-0-3-0-mac-teleprompter/).

### My Little CRM

```sh
brew install --cask repasscloud/tap/my-little-crm
```

[My Little CRM](/products/my-little-crm/) is a private, offline record of your calls, emails and letters with companies and people. It needs macOS 12 or later on Apple silicon. It's [on the App Store as well](/news/my-little-crm-1-2-app-store/), so choose whichever way you prefer to get updates.

## The tools

### frk

```sh
brew install repasscloud/tap/frk
```

[frk](/products/frk/) builds, signs, verifies and releases Flutter apps, and [now publishes them to Google Play](/news/frk-0-3-0-google-play-homebrew/). It needs macOS 14 or later, Apple silicon and Flutter. On other computers, you can install it from pub.dev.

### CurseDelete 2

```sh
brew install repasscloud/tap/cursdel
```

[CurseDelete 2](/products/cursedelete/) deletes files and folders that are too big, too deep or too stubborn for the usual tools. It's a complete rewrite in Rust of our original deletion utility, and the command is `cursdel`.

It starts deleting while it's still reading the folder, so it doesn't need to list everything first. It adjusts how much it does at once to suit your disk or file server. And it refuses to delete the root of a drive or a network share, even if a link disguises it as something else.

It's still pre-release software, and deleting is permanent, so always look before you leap:

```sh
cursdel ~/old-builds --dry-run
```

A dry run tells you what would go, and changes nothing. You can also clean up by age. This one shows which files in a `Logs` folder are at least two days old:

```sh
cursdel Logs --age 2d --dry-run
```

### bigdl

```sh
brew install repasscloud/tap/bigdl
```

[bigdl ↗](https://github.com/repasscloud/bigdl) does one job: it downloads large files. If the connection drops, run the same command again and it carries on from where it stopped. If the server allows it, bigdl can fetch a file in several parts at once:

```sh
bigdl https://example.com/large-file.iso --threads 8
```

If the server doesn't support that, it says so and falls back to a normal download. It shows the speed and the time left as it goes. bigdl is written in Swift, has no other dependencies and needs macOS 15 or later.

## Keeping up to date

One command updates everything you've installed with Homebrew, ours included:

```sh
brew update && brew upgrade
```

To remove something, use `brew uninstall` with its name, and add `--cask` for an app.

## What a tap is, and why we have one

Homebrew has a main catalogue, and anyone can publish their own list of packages beside it. That list is called a tap. Ours is `repasscloud/tap`, and [it's public on GitHub ↗](https://github.com/repasscloud/homebrew-tap), so you can read exactly what each package does before you install it.

Each package points to one specific release on GitHub and includes that release's SHA-256 checksum. Homebrew compares the two before it installs anything. If the file isn't the one we published, the install stops.

We also run a check on every change to the tap. It downloads each file and confirms its checksum, contents and processor type before the change is published.

You don't need to add the tap yourself. The commands above do it for you.

## If you don't use Homebrew

Nothing changes. Every product still has its own downloads, and several run on more than the Mac: My Little CRM is on iPhone, iPad, Android and Windows, frk runs on Linux and Windows, and CurseDelete 2 has a Windows build. Start with the [products page](/products/).

If you've never used Homebrew and you're curious, [brew.sh ↗](https://brew.sh) has the installer and a short introduction. If one of our packages gives you trouble, [open an issue on the tap ↗](https://github.com/repasscloud/homebrew-tap/issues) and we'll take a look.
