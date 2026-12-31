---
title: Double Shutter
summary: A solitaire dice game with a training mode that shows your odds, personal stats and a friends leaderboard.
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
    alt: "A board mid-game with several tiles shut and a roll of 8 to play"
    caption: "Shut tiles and uncover the top row"
  - src: ../../assets/shots/double-shutter/training.png
    alt: "Training mode with a chart showing a 7.8% win chance, up 1.8 points, and an undo button"
    caption: "Training mode tracks your odds"
  - src: ../../assets/shots/double-shutter/stats.png
    alt: "The stats screen with sample figures for shut rate, perfect games and streaks, above a calendar of days played"
    caption: "Personal stats and a calendar"
  - src: ../../assets/shots/double-shutter/graph.png
    alt: "A line chart of the average distance from optimal play over December, with sample data"
    caption: "Tap a number to see it over time"
  - src: ../../assets/shots/double-shutter/friends.png
    alt: "A leaderboard of made-up friends ranked by distance from optimal play, with an Invite a friend button"
    caption: "Invite friends and compare"
  - src: ../../assets/shots/double-shutter/friend.png
    alt: "The stats of a made-up friend named Maya"
    caption: "Open a friend’s stats"
---

## The game

Shut the Box, on two rows of tiles numbered 1 to 9. Roll the dice, shut tiles that add up to your roll, and uncover the top row as you go. It's based on Double Shutter, designed by Thierry Denoual and published by Blue Orange Games. This is an unofficial version.

## What I built

A guided tutorial played on the real board, and a training mode that shows your chance of winning under best play, flags weaker moves and lets you undo them.

## Stats and friends

Your stats cover streaks, shut rate, perfect games, distance from optimal play and your best comeback, which you can watch again. Tap a number to see it over time.

Friends join by invite link. A leaderboard ranks you by one stat at a time, and you can open a friend's stats and watch their best comeback. They see the name you pick, never your email.

No account is needed to play. Signing in with Google is optional, keeps your games in step across devices and lets you add friends.
