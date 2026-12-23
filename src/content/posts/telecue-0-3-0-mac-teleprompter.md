---
title: "TeleCue 0.3.0: A Free Teleprompter for Your Mac"
description: "TeleCue is a free, open-source teleprompter that floats by your camera and scrolls at your speaking pace. Version 0.3.0 is out now for the Mac."
pubDate: 2026-12-24T03:00:00Z
heroImage: "../../assets/products/telecue/mac-1-editor-and-prompter.webp"
tags:
  - "telecue"
  - "mac"
  - "video"
  - "open source"
---

You can usually tell when someone on a video is reading. Their eyes drop to the bottom of the screen, or slide off to one side, and the moment is gone. The words might be good, but they're no longer talking to you.

TeleCue helps with that. It's a teleprompter for your Mac. Paste in your script, open the prompter and drag it up beside your camera. It scrolls at the speed you speak, so you can read and look at the lens at the same time.

Version 0.3.0 is out now. It's free and open source, and there's no account, advertising or tracking.

## How it works

The prompter is a window that floats above your other apps. Put it right under the camera, make it as wide or as narrow as you like, and press Space to start.

**It moves at your pace.** Choose a speed from 80 to 250 words per minute. TeleCue shows the word count and reading time before you begin, so you know whether a script fits the slot. You can speed up or slow down with the arrow keys while you read.

**It keeps your eyes in one place.** A focus guide marks the line you're on. Move it up or down to suit where your camera is, or turn it off.

**It forgives you.** If you lose your place or want to repeat a line, scroll by hand. TeleCue carries on from there at the same pace.

**It reads Markdown.** Plenty of scripts start as notes. TeleCue opens plain text and Markdown files, shows headings, lists and emphasis properly, and counts only the words you'll say.

**It works with teleprompter glass.** One key mirrors the text, so the reflection reads the right way round.

## What's new in 0.3.0

This release is about making TeleCue something you can rely on.

- **Your script is saved as you type** and is there when you reopen the app.
- **It works like a proper document app.** New, Open, Save, Save As and Open Recent all behave as you'd expect, and you can open a script from Finder. If you're about to replace a script you haven't saved to a file, TeleCue asks first.
- **The display stays awake** while the prompter is open, so your Mac won't go to sleep mid-take.
- **You can adjust the line spacing**, as well as the text size and pace.
- **Every button has a VoiceOver name.**
- **The focus guide is centred.** It used to start too far to the right and run off the edge.
- **There's a normal Mac download.** You can now get a disk image for Apple silicon or Intel. It's signed by RePass Cloud and notarised by Apple.

The full list is in the [release notes](/products/telecue/release-notes/).

## A few tips for reading on camera

These come down to one idea: make the reading as easy as possible, so that you can think about the person watching.

1. **Get the window close to the lens.** The nearer the text is to your camera, the less your eyes appear to move.
2. **Make the window narrow.** Short lines mean less movement from side to side.
3. **Sit a little further back.** Distance hides small eye movements. Make the text bigger to suit.
4. **Write the way you talk.** Read the script aloud once and change anything you stumble over.
5. **Start slower than you think.** It's easy to rush when you're nervous.

If you use TeleCue on a video call, share a single window rather than your whole screen. The prompter may be visible to others if you share everything.

## iPhone and iPad are next

We've also built TeleCue for iPhone and iPad. It has a full-screen prompter with controls that fade while you read, it opens scripts from Files, and it works with a hardware keyboard or a Bluetooth page turner as a remote.

It isn't on the App Store yet. It's coming soon, along with a Mac App Store version, and we'll post here when it arrives.

## Your scripts stay with you

TeleCue doesn't connect to the internet. Your script and settings stay on your device, which matters if you're rehearsing an announcement that isn't public yet. The [TeleCue privacy policy](/legal/telecue-privacy/) is short, because there isn't much to say.

## Get TeleCue

You'll need macOS 14 or later. Download it from the [TeleCue page](/products/telecue/#download), or install it with Homebrew:

```sh
brew install --cask repasscloud/tap/telecue
```

There's a short demo video on the [product page](/products/telecue/), and the code is [on GitHub ↗](https://github.com/repasscloud/telecue) under the MIT licence. If you make something with it, or something gets in your way, [we'd like to hear about it](/contact/).
