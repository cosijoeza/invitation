"use strict";

// Music background

const backgroundMusic = document.getElementById("background-music");
backgroundMusic.volume = 0.4;

function removeMusicInteractionListeners() {
  document.removeEventListener("pointerdown", startBackgroundMusic);
  document.removeEventListener("keydown", startBackgroundMusic);
}

function startBackgroundMusic() {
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
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === heroIndex));
  heroDots.forEach((dot, i) => dot.classList.toggle("active", i === heroIndex));
}

document.querySelector(".hero-prev").addEventListener("click", () => showHero(heroIndex - 1));
document.querySelector(".hero-next").addEventListener("click", () => showHero(heroIndex + 1));
heroDots.forEach((dot, index) => dot.addEventListener("click", () => showHero(index)));
let heroTimer = reduceMotion ? null : setInterval(() => showHero(heroIndex + 1), 3000);
document.querySelector(".hero").addEventListener("mouseenter", () => {
  if (heroTimer) clearInterval(heroTimer);
});
document.querySelector(".hero").addEventListener("mouseleave", () => {
  if (!reduceMotion) heroTimer = setInterval(() => showHero(heroIndex + 1), 3000);
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  mainNav.classList.toggle("open", !open);
});
mainNav.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

// Time for wedding

const weddingDate = new Date("2027-01-09T08:00:00");
function updateCountdown() {
  const distance = Math.max(0, weddingDate.getTime() - Date.now());
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);
  document.querySelector('[data-count="days"]').textContent = String(days).padStart(2, "0");
  document.querySelector('[data-count="hours"]').textContent = String(hours).padStart(2, "0");
  document.querySelector('[data-count="minutes"]').textContent = String(minutes).padStart(2, "0");
  document.querySelector('[data-count="seconds"]').textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Gallery slides

const galleryTrack = document.querySelector(".gallery-track");
const galleryImages = [...galleryTrack.querySelectorAll("img")];
const carousel = document.querySelector(".gallery-carousel");

let galleryIndex = 0;
const autoplayDelay = 2000; // 2 segundos: ritmo medianamente rápido
let autoplayTimer = null;

function getVisibleCount() {
  return window.innerWidth < 700 ? 1 : 2;
}

function showGallery(index) {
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
  if (reduceMotion) return;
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

carousel.addEventListener("mouseenter", stopAutoplay);
carousel.addEventListener("mouseleave", startAutoplay);
window.addEventListener("resize", () => showGallery(galleryIndex));

showGallery(0);
startAutoplay();

// Autoscroll

const autoScroll = (() => {
  const CONFIG = {
    speed: 40,
  };

  let active = false;
  let initialTimer = null;
  let frameId = null;
  let previousTime = null;
  let phase = "down";
  let rsvpTarget = 0;

  const root = document.documentElement;
  const hero = document.querySelector(".hero");
  const rsvp = document.querySelector(".organization");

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

  function removeCancellationListeners() {
    document.removeEventListener("click", cancel);
    document.removeEventListener("touchstart", cancel);
    document.removeEventListener("wheel", cancel);
    document.removeEventListener("keydown", cancelKey);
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

  function addCancellationListeners() {
    document.addEventListener("click", cancel, { passive: true });
    document.addEventListener("touchstart", cancel, { passive: true });
    document.addEventListener("wheel", cancel, { passive: true });
    document.addEventListener("keydown", cancelKey);
  }

  function animate(timestamp) {
    if (!active) {
      return;
    }

    if (previousTime === null) {
      previousTime = timestamp;
    }

    const elapsedSeconds = (timestamp - previousTime) / 1000;
    previousTime = timestamp;
    const distance = CONFIG.speed * elapsedSeconds;

    if (phase === "down") {
      const documentBottom = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      const nextPosition = Math.min(window.scrollY + distance, documentBottom);
      window.scrollTo(0, nextPosition);

      if (nextPosition >= documentBottom - 1) {
        phase = "up";
        previousTime = null;
      }
    } else {
      const nextPosition = Math.max(window.scrollY - distance, rsvpTarget);
      window.scrollTo(0, nextPosition);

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

    active = true;
    phase = "down";
    previousTime = null;

    rsvpTarget = Math.min(
      rsvp.getBoundingClientRect().top + window.scrollY,
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      )
    );

    window.scrollTo(0, hero.getBoundingClientRect().top + window.scrollY);
    root.classList.add("auto-scroll-active");
    addCancellationListeners();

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
