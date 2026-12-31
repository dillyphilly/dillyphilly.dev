---
title: Minecraft Playground
summary: Block-by-block plans for circles, domes and pictures in Minecraft.
client: Personal project
year: 2025 – 2026
order: 3
featured: true
logo: /logos/mc-playground.svg
figure: { value: "222", label: blocks to match your pictures against }
flow: [Pick a shape or picture, Preview the plan, Build it row by row]
tags: [TypeScript, React, Algorithms]
link: { label: Open Minecraft Playground, href: "https://dillyphilly.github.io/minecraftplayground/" }
shots:
  - src: ../../assets/shots/mc-playground/dome.png
    alt: "A 3D model of a dome 31 blocks across with level 8 highlighted"
    caption: "Domes, level by level and in 3D"
  - src: ../../assets/shots/mc-playground/picture.png
    alt: "A mushroom picture rebuilt from Minecraft blocks, with a list of the blocks needed"
    caption: "Pictures, with a shopping list"
  - src: ../../assets/shots/mc-playground/build.png
    alt: "Build mode on row 9 of 17, saying where to place the next block"
    caption: "Build it, one row at a time"
---

## The problem

Minecraft is made of cubes, so there's no such thing as a circle. Builders have to work out which blocks come closest, one row at a time.

## What I built

A playground that works it out for you: circles up to 256 blocks across, domes up to 128 with a plan for each level and a 3D view, and pictures turned into blocks with a shopping list.

Every plan has a "Build it" view that goes one row or column at a time and remembers where you stopped. It installs to a phone and works offline, and your pictures never leave the device.

This is not an official Minecraft product, and it isn't approved by or associated with Mojang or Microsoft.
