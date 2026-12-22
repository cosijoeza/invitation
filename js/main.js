"use strict";

// Music background

const backgroundMusic = document.getElementById("background-music");
if (backgroundMusic) {
  backgroundMusic.volume = 0.4;
}

function removeMusicInteractionListeners() {
  document.removeEventListener("pointerdown", startBackgroundMusic);
  document.removeEventListener("keydown", startBackgroundMusic);
}

function startBackgroundMusic() {
  if (!backgroundMusic) return;
  const playPromise = backgroundMusic.play();

  if (playPromise !== undefined) {
    playPromise
      .then(removeMusicInteractionListeners)
      .catch(() => {
        // Autoplay restrictions may still prevent playback until a later interaction.
      });
  }
}

window.addEventListener("load", startBackgroundMusic);
document.addEventListener("pointerdown", startBackgroundMusic);
document.addEventListener("keydown", startBackgroundMusic);

// First slides

const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroDots = [...document.querySelectorAll(".hero-dots button")];
let heroIndex = 0;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showHero(index) {
  if (!heroSlides.length) return;
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === heroIndex));
  heroDots.forEach((dot, i) => dot.classList.toggle("active", i === heroIndex));
}

const heroPrev = document.querySelector(".hero-prev");
const heroNext = document.querySelector(".hero-next");
const heroSection = document.querySelector(".hero");

if (heroPrev) heroPrev.addEventListener("click", () => showHero(heroIndex - 1));
if (heroNext) heroNext.addEventListener("click", () => showHero(heroIndex + 1));
heroDots.forEach((dot, index) => dot.addEventListener("click", () => showHero(index)));

let heroTimer = reduceMotion ? null : setInterval(() => showHero(heroIndex + 1), 3000);
if (heroSection) {
  heroSection.addEventListener("mouseenter", () => {
    if (heroTimer) clearInterval(heroTimer);
  });
  heroSection.addEventListener("mouseleave", () => {
    if (!reduceMotion) heroTimer = setInterval(() => showHero(heroIndex + 1), 3000);
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    mainNav.classList.toggle("open", !open);
  });
  mainNav.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
}

// Time for wedding

const weddingDate = new Date("2027-01-09T08:00:00");
function updateCountdown() {
  const distance = Math.max(0, weddingDate.getTime() - Date.now());
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);
  const daysEl = document.querySelector('[data-count="days"]');
  const hoursEl = document.querySelector('[data-count="hours"]');
  const minutesEl = document.querySelector('[data-count="minutes"]');
  const secondsEl = document.querySelector('[data-count="seconds"]');

  if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
  if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
  if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Gallery slides

const galleryTrack = document.querySelector(".gallery-track");
const galleryImages = galleryTrack ? [...galleryTrack.querySelectorAll("img")] : [];
const carousel = document.querySelector(".gallery-carousel");

let galleryIndex = 0;
const autoplayDelay = 2000;
let autoplayTimer = null;

function getVisibleCount() {
  return window.innerWidth < 700 ? 1 : 2;
}

function showGallery(index) {
  if (!galleryTrack || !galleryImages.length) return;
  const visible = getVisibleCount();
  const maxIndex = Math.max(0, galleryImages.length - visible);

  if (index > maxIndex) {
    galleryIndex = 0;
  } else if (index < 0) {
    galleryIndex = maxIndex;
  } else {
    galleryIndex = index;
  }

  galleryTrack.style.transform = `translateX(-${galleryIndex * (100 / visible)}%)`;
}

function startAutoplay() {
  if (reduceMotion || !galleryImages.length) return;
  stopAutoplay();
  autoplayTimer = setInterval(() => {
    showGallery(galleryIndex + 1);
  }, autoplayDelay);
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}

if (carousel) {
  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
}
window.addEventListener("resize", () => showGallery(galleryIndex));

showGallery(0);
startAutoplay();

// Autoscroll (corregido para iPhone / Safari)

const autoScroll = (() => {
  const CONFIG = {
    speed: 40,
    initialDelay: 1200,
    touchGraceMs: 400,
  };

  let active = false;
  let startedAt = 0;
  let initialTimer = null;
  let frameId = null;
  let previousTime = null;
  let phase = "down";
  let rsvpTarget = 0;

  const root = document.documentElement;
  const hero = document.querySelector(".hero");
  const rsvp = document.querySelector(".organization");

  function scrollToY(y) {
    try {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, y);
    }
  }

  function getScrollTop() {
    return window.scrollY || window.pageYOffset || root.scrollTop || 0;
  }

  function getDocumentBottom() {
    const scrollHeight = Math.max(
      root.scrollHeight,
      document.body ? document.body.scrollHeight : 0
    );
    const viewportHeight = window.visualViewport
      ? window.visualViewport.height
      : window.innerHeight;

    return Math.max(0, scrollHeight - viewportHeight);
  }

  function stop({ removeListeners = true } = {}) {
    active = false;

    if (initialTimer !== null) {
      window.clearTimeout(initialTimer);
      initialTimer = null;
    }

    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }

    previousTime = null;
    root.classList.remove("auto-scroll-active");

    if (removeListeners) {
      removeCancellationListeners();
    }
  }

  function cancel() {
    stop();
  }

  function handleTouchCancel() {
    if (performance.now() - startedAt < CONFIG.touchGraceMs) return;
    cancel();
  }

  function cancelKey(event) {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === " " ||
      event.key === "PageDown" ||
      event.key === "PageUp"
    ) {
      cancel();
    }
  }

  function removeCancellationListeners() {
    window.removeEventListener("touchmove", handleTouchCancel);
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("keydown", cancelKey);
  }

  function addCancellationListeners() {
    window.addEventListener("touchmove", handleTouchCancel, { passive: true });
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("keydown", cancelKey);
  }

  function animate(timestamp) {
    if (!active) return;

    if (previousTime === null) {
      previousTime = timestamp;
    }

    const elapsedSeconds = Math.min((timestamp - previousTime) / 1000, 0.1);
    previousTime = timestamp;
    const distance = CONFIG.speed * elapsedSeconds;

    const currentY = getScrollTop();

    if (phase === "down") {
      const documentBottom = getDocumentBottom();
      const nextPosition = Math.min(currentY + distance, documentBottom);
      scrollToY(nextPosition);

      if (nextPosition >= documentBottom - 1) {
        phase = "up";
        previousTime = null;
      }
    } else {
      const nextPosition = Math.max(currentY - distance, rsvpTarget);
      scrollToY(nextPosition);

      if (nextPosition <= rsvpTarget + 1) {
        stop();
        return;
      }
    }

    frameId = window.requestAnimationFrame(animate);
  }

  function start() {
    if (
      !hero ||
      !rsvp ||
      (window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }

    const documentBottom = getDocumentBottom();
    if (documentBottom <= 0) return;

    active = true;
    startedAt = performance.now();
    phase = "down";
    previousTime = null;

    rsvpTarget = Math.min(
      rsvp.getBoundingClientRect().top + getScrollTop(),
      documentBottom
    );

    root.classList.add("auto-scroll-active");
    scrollToY(Math.min(hero.getBoundingClientRect().top + getScrollTop(), documentBottom));
    //addCancellationListeners();

    initialTimer = window.setTimeout(() => {
      initialTimer = null;
      if (active) {
        frameId = window.requestAnimationFrame(animate);
      }
    }, CONFIG.initialDelay);
  }

  function initialize() {
    if (document.readyState === "complete") {
      start();
    } else {
      window.addEventListener("load", start, { once: true });
    }
  }

  return { initialize };
})();

autoScroll.initialize();