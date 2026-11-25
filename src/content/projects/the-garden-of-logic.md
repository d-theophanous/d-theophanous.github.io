---
title: The Garden of Logic
summary: An applied game that teaches you simple propositional logic and introduces some laws and their formulas.
cover: /images/projects/Garden.png
order: 3
year: '2025'
role: Programmer
team: 7 people
duration: 8 weeks
tools: [Unity, C#]
youtube: H-L148IeC-8
links:
  - label: Play on itch.io
    url: https://domdoesburg.itch.io/the-garden-of-logic
gallery:
  - src: /images/projects/ga1.png
    alt: The start screen UI
  - src: /images/projects/ga2.png
    alt: The level selection UI
  - src: /images/projects/ga3.png
    alt: 'The first level, with a description that appears when you hover over a plant: "I need water, but I also need sun"'
  - src: /images/projects/ga4.png
    alt: The level complete UI that shows the requirements you have met and the equivalent formula
  - src: /images/projects/ga5.png
    alt: Example of how a level could be solved
  - src: /images/projects/ga6.png
    alt: 'The hint UI giving an example that helps you solve the puzzle: "I want an ice cream with chocolate and vanilla, so I do not want an ice cream that does not have chocolate or does not have vanilla."'
  - src: /images/projects/ga7.png
    alt: The level failed UI
  - src: /images/projects/ga8.png
    alt: The level complete UI that shows the requirements you have met and the equivalent formula
  - src: /images/projects/ga9.png
    alt: The level complete UI that shows the requirements you have met and the equivalent formula
---

## About the game

The Garden of Logic teaches players propositional logic and some common laws and their formulas. The player has a garden with plants whose resource needs change every level. These resources (e.g., water and sun) represent the variables in propositional formulas (usually A, B, etc.). The player can place pipes that combine these resources so that the plants are happy. Once every plant has the resources it needs, the level is complete.

## My role

As one of the three developers, I was tasked with creating the system for the propositional logic. With this system, we had to be able to check whether two formulas had the same truth values. For example, A had to be equivalent to ¬¬A (not not A). I implemented a class for formulas, which could be made up of multiple variables that in turn could be combined using connectives.
