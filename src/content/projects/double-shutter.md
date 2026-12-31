---
title: Double Shutter
summary: A solitaire dice game for phones and computers, with a training mode that shows your odds.
client: Personal project
year: "2026"
order: 2
featured: true
logo: /logos/double-shutter.svg
figure: { value: "18 tiles", label: "to shut, one roll at a time" }
flow: [Roll the dice, Shut tiles, Review your moves]
tags: [JavaScript, Game design, Algorithms, Cloudflare Workers]
link: { label: Play Double Shutter, href: "https://doubleshutter.io" }
shots:
  - src: ../../assets/shots/double-shutter/play.png
    alt: "A board mid-game with several tiles shut, the top row showing, and a roll of 8"
    caption: "Shut tiles and uncover the top row"
  - src: ../../assets/shots/double-shutter/training.png
    alt: "Training mode with a chart showing a 7.8% win chance, up 1.8 points, and an undo button"
    caption: "Training mode tracks your odds"
  - src: ../../assets/shots/double-shutter/tutorial.png
    alt: "The first tutorial card above a board of tiles 1 to 9 and a Roll button"
    caption: "A tutorial on the real board"
---

## The game

Shut the Box, on two rows of tiles numbered 1 to 9. Roll the dice, shut tiles that add up to your roll, and uncover the top row as you go. It's based on Double Shutter, designed by Thierry Denoual and published by Blue Orange Games. This is an unofficial version.

## What I built

A guided tutorial played on the real board, and a training mode that shows your chance of winning under best play, flags weaker moves and lets you undo them. Stats track streaks, perfect games and your best comeback.

No account is needed. Signing in with Google is optional and keeps your games in step across devices.
