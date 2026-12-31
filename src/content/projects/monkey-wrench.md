---
title: Monkey Wrench
summary: A board that shows where every car in a body shop is, from check-in to pickup.
client: 5280 Auto Hail Repair & Collision Center
year: 2025 – 2026
order: 4
logo: /logos/monkey-wrench.svg
figure: { value: "5 stages", label: "from check-in to pickup, on one board" }
flow: [Check-in, Body and paint, Ready for pickup]
tags: [TypeScript, React, Django, React Native, PostgreSQL]
link: { label: Visit monkeywrench.repair, href: "https://monkeywrench.repair" }
shots:
  - src: ../../assets/shots/monkey-wrench/board.png
    alt: "A board of sample cars in Check-in, Body, Paint, Reassembly and Ready columns, with late and blocked cars flagged"
    caption: "Every car on one board, with late cars kept on top"
  - src: ../../assets/shots/monkey-wrench/car.png
    alt: "Details for a sample car that is 2 days late, with its stages and a Move to Paint button"
    caption: "Open a car to see its dates and move it on"
---

## The problem

A repair passes through several departments, and everyone involved needs to know where it stands, including the customer.

## Where it started

My buddy [Gus](https://gusmontana.com/) and I built a full-stack app for 5280, with web and mobile front ends, a Django REST backend and a relational database. Gus worked on the web front end while I worked on the React Native mobile front end, and we shared the rest, including design, planning and the backend. New repairs were processed faster and overall repair times went down.

## Where it is now

[monkeywrench.repair](https://monkeywrench.repair) isn't the app we made for 5280. It's the starting point for a more general version that any auto shop could use, with a clickable prototype of the car board. It shows the stage every car is in and which ones are late or blocked, and you can drag cars to move or reorder them. It runs on sample cars saved in your browser, and it's laid out for a computer screen.
