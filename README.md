# Wedding Invitation

A static, responsive wedding invitation for Deborah and Cosijoeza. The project uses plain HTML, CSS, and JavaScript, with no framework or build process.

## Features

- Spanish invitation cover and wedding page
- Responsive layout for mobile and desktop
- Wedding countdown to 9 January 2027
- Hero carousel and lazy-loaded photo gallery
- Mobile navigation
- Ceremony, reception, pass-count, and gratitude sections
- Looping background music with browser autoplay fallback
- Accessible landmarks, labels, keyboard controls, and reduced-motion support
- Local, optimized image assets

## Setup

No dependencies or installation are required.

Open `index.html` directly in a browser, or serve the project locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```text
/
├── index.html
├── invitacion.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── README.md
│   ├── audio/
│   │   └── cancion.ogg
│   ├── img/
│   └── video/
│       └── video-portada.mp4
├── README.md
└── IMPLEMENTATION_GUIDE.md
```

## Content and Customization

- Edit names, date, event details, and invitation copy in `index.html` and `invitacion.html`.
- Update colors, typography, layout, and responsive rules in `css/styles.css`.
- Update the countdown, carousels, navigation, and gallery behavior in `js/main.js`.
- Replace photos in `assets/img/` and update their paths in `index.html`, `invitacion.html`, or `css/styles.css`.
- Replace `assets/audio/cancion.ogg` to change the background music.
- Replace `assets/video/video-portada.mp4` to change the cover video.

The countdown target is configured as `2027-01-09T08:00:00` in local time. Update this value when the final wedding date or ceremony time changes.

## Background music

The invitation plays `assets/audio/cancion.ogg` as a continuously looping background track. The initial volume is set to `0.4`.

Browsers may block audio autoplay. The script first attempts to start the track when the page loads, then retries on the first pointer or keyboard interaction if playback was blocked.

## Verification

Before deployment:

- Test all navigation, carousel, gallery, countdown, and music controls.
- Check desktop, tablet, and mobile layouts.
- Check browser console output and broken image or audio paths.
- Test keyboard navigation and screen-reader labels.
- Verify reduced-motion behavior and that all local assets load.

See [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for maintenance conventions.
