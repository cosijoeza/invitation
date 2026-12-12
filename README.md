# Wedding Invitation

A static, responsive wedding invitation for Deborah and Cosijoeza.

The project uses plain HTML, CSS, and JavaScript, with no framework or build process.

## Features

- Responsive invitation layout
- Wedding countdown
- Hero carousel and photo gallery
- Mobile navigation
- Couple, ceremony, party, and RSVP sections
- Looping background music with browser autoplay fallback
- Accessible landmarks, labels, keyboard controls, and reduced-motion support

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
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── audio/
│   └── cancion.ogg
├── img/
│   ├── couple/
│   ├── engaged/
│   ├── event/
│   ├── fonts/
│   └── heavy/
├── assets/
│   └── README.md
├── README.md
└── IMPLEMENTATION_GUIDE.md
```

## Content and Customization

- Edit names, date, event details, and invitation copy in `index.html`.
- Update colors, typography, layout, and responsive rules in `css/styles.css`.
- Update the countdown, carousels, navigation, and RSVP behavior in `js/main.js`.
- Replace photos in `img/` and update their paths in `index.html` or `css/styles.css`.
- Replace `audio/cancion.ogg` to change the background music.

The countdown target is configured as `2027-01-09T08:00:00` in local time. Update this value when the final wedding date or ceremony time changes.

## Background music

The invitation plays `audio/cancion.ogg` as a continuously looping, background track. The initial volume is set to `0.4`.

Browsers may block audio autoplay. The script first attempts to start the track when the page loads, then retries on the first pointer or keyboard interaction if playback was blocked.

## RSVP

The RSVP form currently provides client-side confirmation only. It resets after submission and does not store or send guest responses. Connect it to a form service or backend before production use.

## Verification

Before deployment:

- Test all navigation, carousel, gallery, countdown, and RSVP controls.
- Check desktop, tablet, and mobile layouts.
- Check browser console output and broken image or audio paths.
- Test keyboard navigation and screen-reader labels.
- Verify reduced-motion behavior.

See [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for maintenance conventions.
