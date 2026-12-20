# Skand Ashwani Singh · Profile Card

A responsive personal profile card focused on generative AI and retrieval-augmented generation (RAG). It uses plain HTML, CSS, and JavaScript.

## Run locally

Download or clone this repository, then double-click `index.html` to open it in a browser. No dependencies, build step, or local server are required.

## Features

- Three skill badges for Generative AI & LLMs, RAG Pipelines, and Prompt Engineering.
- A typing animation that cycles through AI Engineer, LLM Developer, and RAG Pipeline Developer without shifting the card. It pauses when the tab is hidden and shows AI Engineer when reduced motion is enabled.
- Light and dark themes that follow the system preference initially. The toggle remembers your choice when browser storage is available.
- Email, GitHub, and LinkedIn links. **Copy email** confirms success with a button state and a toast. If clipboard access is unavailable, it selects the address for manual copying.
- Visible keyboard focus indicators and screen reader text for the animated roles.

## Quick submission checks

1. Switch between light and dark mode, then reload to check that the selected theme persists.
2. Click **Copy email** and paste the result to verify the address. If clipboard access is blocked, check that the address is selected and the manual copy prompt appears.
3. Set the viewport to 360 px and confirm that the badges fit without horizontal scrolling and the card stays the same height as the roles change.
4. Enable reduced motion to verify that the role stays static. With reduced motion off, switch tabs and return to check that the animation resumes.

## Project files

- `index.html` contains the profile content and contact links.
- `style.css` defines the responsive layout, themes, and interaction styles.
- `script.js` handles theme selection, clipboard feedback, and role animation.
