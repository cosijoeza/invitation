# Asset Inventory

Store local images, icons, audio, and video used by the invitation in this directory.

## Directories

- `img/couple/`: the couple background image.
- `img/engaged/`: hero and gallery photographs.
- `img/event/`: ceremony background.
- `img/fonts/`: decorative backgrounds, leaf graphics, and separators.
- `img/icons/`: the favicon.
- `audio/cancion.ogg`: looping background music.
- `video/video-portada.mp4`: opening cover video.

## Optimization

Raster images have been resized, stripped of unnecessary metadata, and compressed for web use. Keep one source copy if higher-resolution originals are needed for print or future editing.

Before deployment:

- confirm every asset has an appropriate license;
- keep filenames and paths synchronized with HTML and CSS references;
- run a broken-reference check;
- retain `loading="lazy"` for below-the-fold gallery images;
- retain reduced-motion fallbacks for video, carousel, and smooth scrolling.
