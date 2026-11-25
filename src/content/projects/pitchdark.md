---
# ✏️ Everything between the two --- lines is the "info card" of the project.
title: Pitch Dark
summary: Pitch Dark is a collaborative, blind-inclusive applied game that aims to teach children simple musical intervals. It was developed and evaluated as part of my master's thesis.
cover: /images/projects/PitchDark.png
coverAlt: Improvisation scene from Pitch Dark
order: 1
featured: false
year: '2026'
role: Sole developer & researcher
team: 2 people
duration: 5 months
tools: [Unity, C#, FMOD, Riptide]
youtube: BscLG6O_rNI
links:
  - label: GitHub
    url: https://github.com/d-theophanous/Pitch_Dark
  - label: Read the thesis
    url: https://studenttheses.uu.nl/items/2be56c81-add3-42d6-ab44-82e2bf852c01
# Pictures shown side by side at the end of the page. Put them in public/images/projects/
gallery:
  - src: /images/projects/pd1.png
    alt: The first NPC meeting you and explaining what happened
  - src: /images/projects/pd2.png
    alt: A door in the labyrinth
  - src: /images/projects/pd3.png
    alt: An NPC explaining the music theory you need to solve the first puzzle
  - src: /images/projects/pd4.png
    alt: The puzzle UI from the perspective of the player who has to input the correct interval sequence
  - src: /images/projects/pd5.png
    alt: The puzzle UI from the perspective of the player who has the solution sequence
  - src: /images/projects/pd6.png
    alt: Text on the screen being enlarged by the magnifying glass
  - src: /images/projects/pd7.png
    alt: An NPC talking to you after you solved a puzzle
  - src: /images/projects/pd8.png
    alt: NPCs playing different instruments during the improvisation sequence
---

<!-- ✏️ Everything below is normal Markdown. Write it like a short case study. -->

## About the game

Since my supervisor had already supervised two master's theses about building games for people who are blind or have low vision, she had good connections and knowledge to build on. The main differences in my thesis were that the game was meant to be educational and that it focused on musical intervals instead of rhythm.

After some brainstorming and feedback from the children themselves, we decided to make it a first-person puzzle game that takes place in a labyrinth. Both players start separated from each other and get tasked to find each other again. While traversing the labyrinth they meet members of a band that also got lost in the labyrinth. You also encounter a few closed doors that can only be opened by solving a music puzzle. These puzzles can only be solved together since the two players have different information that has to be communicated. After each door is opened, the band members invite you to play with them. During this improvisation you can play the intervals you learned and try the instruments of the band members. 

## My role

Except for the audio tracks that play during the improvisation, I developed the game on my own.
Here are some noteworthy implementations:
- **Local two-player networking** with the Riptide library
- **Adaptive audio in FMOD**: 3D spatial audio, callbacks, pitch shifting and dynamic audio tracks that switch between instruments
- A waypoint-and-raycast **navigation helper** that guides players through the level
- **Accessibility features** such as TTS, a magnifying glass and audio descriptions

## The research

The experiment took place at three different schools with a total of 27 children, some of whom were blind or had low vision. After they played the game in pairs, I measured **collaboration**, **interval knowledge**, **motivation** and **game experience** using questionnaires and pre- and post-tests.

The results showed that the children rated their collaboration positively, rated the game highly across different categories and showed an increase in knowledge. Only motivation remained unchanged.

## What I learned

I struggled the most with implementing different accessibility features and with setting up networking on the schools' computers. Surprisingly, Unity's built-in accessibility hierarchy worked very poorly, and instead of being able to make my game work with common screen readers, I had to implement it from scratch. Using the school computers was another problem, since internal restrictions made it hard to get my network setup to work.

In terms of accessibility design, this project was an eye-opener for me. I found so many resources online and so many helpful communities and individuals that it changed how I approach game design overall. I learned that inclusivity is not something that starts to matter after the game has been developed, but an integral part of it from the beginning.

<!--
Adding images inside the text:
1. Put the image in public/images/projects/
2. Write:  ![What the image shows](/images/projects/your-image.png)
-->
