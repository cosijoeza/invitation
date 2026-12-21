# Implementation Guide

## Overview

The site is a static HTML, CSS, and JavaScript project. It should not require a framework, package manager, or build process.

## Files

- `index.html`: opening cover, metadata, and transition to the invitation.
- `invitacion.html`: semantic invitation content and local media references.
- `css/styles.css`: global variables, layout, components, responsive rules, and animations.
- `js/main.js`: countdown, carousel, navigation, and other interactive behavior.
- `assets/`: images, fonts, audio, video, and their documentation.
- `README.md`: setup and project overview.

## Asset Conventions

Store production media under `assets/`:

- `assets/img/couple/`: couple portrait used by the main section.
- `assets/img/engaged/`: hero and gallery photography.
- `assets/img/event/`: ceremony imagery.
- `assets/img/fonts/`: decorative backgrounds and separators.
- `assets/img/icons/`: favicon.
- `assets/audio/`: looping background music.
- `assets/video/`: opening cover video.

Only reference assets that are actively used. Add meaningful Spanish alternative text to informative images, leave decorative images empty, and use `loading="lazy"` for below-the-fold gallery images.

Before adding an asset, verify that it is licensed for the wedding site and optimize it for web delivery.

## Adding Sections

1. Add the section to the existing semantic structure in `invitacion.html`.
2. Keep section-specific classes together under descriptive names in `styles.css`.
3. Use JavaScript only for behavior unavailable through HTML or CSS.
4. Update the asset inventory and documentation when adding local media.

## Styles and Motion

Use the CSS variables in `:root` for the primary, secondary, neutral, text, and contrast colors. Preserve the existing Playfair Display, Montserrat, and Great Vibes roles unless changing the entire type system consistently.

Use responsive `clamp()` sizes for headings and body copy. Keep transitions short and honor `prefers-reduced-motion`; the JavaScript also disables automatic carousels and smooth scrolling behavior for reduced-motion users.

## Responsive Development

Add mobile-first base styles, then introduce `min-width` breakpoints for larger layouts. Test the page at common mobile, tablet, and desktop widths.

## Accessibility

Use semantic elements, labels, alternative text, keyboard-operable controls, visible focus states, and reduced-motion fallbacks.

## Verification

Before delivery:

- test every interactive control;
- verify desktop and mobile layouts;
- check browser console errors and broken assets;
- test keyboard navigation;
- verify that layouts continue to work with the reduced-motion setting.

All current image paths are local. External links are limited to map destinations and should use `target="_blank"` with `rel="noopener noreferrer"`.
