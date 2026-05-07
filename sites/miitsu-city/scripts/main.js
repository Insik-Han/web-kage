// ECHO CITY — vanilla JS only.

const CHARACTERS = [
  { name: "Echo One",   tag: "VOCAL // ARCHIVE" },
  { name: "Echo Two",   tag: "RHYTHM // ASH" },
  { name: "Echo Three", tag: "STRINGS // RUST" },
  { name: "Echo Four",  tag: "BRASS // FOG" },
  { name: "Echo Five",  tag: "REED // BLOOM" },
  { name: "Echo Six",   tag: "DRONE // GLASS" },
  { name: "Echo Seven", tag: "CHOIR // STATIC" },
  { name: "Echo Eight", tag: "SYNTH // GARDEN" },
  { name: "Echo Nine",  tag: "PERCUSSION // RIVER" },
  { name: "Echo Ten",   tag: "VOICE // EMBER" },
  { name: "Echo Eleven",tag: "SILENCE // SIGNAL" }
];

document.addEventListener("DOMContentLoaded", () => {
  buildCharacters();
  initSwiper();
  initMenu();
  initReveal();
  initParallax();
});

function el(tag, opts = {}) {
  const node = document.createElement(tag);
  if (opts.className) node.className = opts.className;
  if (opts.text) node.textContent = opts.text;
  if (opts.attrs) {
    for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
  }
  if (opts.children) opts.children.forEach(c => c && node.appendChild(c));
  return node;
}

function buildCharacters() {
  const track = document.getElementById("characters-track");
  if (!track) return;

  CHARACTERS.forEach((char, i) => {
    const num = String(i + 1).padStart(2, "0");

    const silhouette = el("div", {
      className: "silhouette",
      attrs: { "aria-hidden": "true" },
      children: [el("span")]
    });
    const portrait = el("div", { className: "character-portrait", children: [silhouette] });

    const meta = el("div", {
      className: "character-meta",
      children: [
        el("span", { className: "character-num", text: `No. ${num}` }),
        el("h3", { className: "character-name", text: char.name }),
        el("p", { className: "character-tag", text: char.tag })
      ]
    });

    const card = el("article", {
      className: "character-card",
      attrs: { tabindex: "0" },
      children: [portrait, meta]
    });

    const slide = el("div", { className: "swiper-slide", children: [card] });
    track.appendChild(slide);
  });

  const total = document.getElementById("char-total");
  if (total) total.textContent = String(CHARACTERS.length).padStart(2, "0");
}

function initSwiper() {
  if (typeof Swiper === "undefined") return;

  const swiper = new Swiper(".characters-swiper", {
    slidesPerView: "auto",
    spaceBetween: 20,
    centeredSlides: true,
    loop: true,
    grabCursor: true,
    speed: 600,
    breakpoints: {
      768: { spaceBetween: 32 },
      1280: { spaceBetween: 48 }
    }
  });

  const counter = document.getElementById("char-current");
  if (counter) {
    swiper.on("slideChange", () => {
      counter.textContent = String(swiper.realIndex + 1).padStart(2, "0");
    });
  }

  document.querySelector(".char-prev")?.addEventListener("click", () => swiper.slidePrev());
  document.querySelector(".char-next")?.addEventListener("click", () => swiper.slideNext());
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.dataset.open = String(!open);
  });

  nav.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.dataset.open = "false";
    })
  );
}

function initReveal() {
  const targets = document.querySelectorAll(
    ".about-inner, .news-list, .movie-frame, .characters-swiper, .links-grid, .footer-credits"
  );
  targets.forEach(node => node.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach(node => node.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });

  targets.forEach(node => io.observe(node));
}

function initParallax() {
  if (typeof gsap === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const clouds = document.querySelectorAll(".hero-cloud");
  const heroTitle = document.querySelectorAll(".hero-title-line");

  if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);

  gsap.from(heroTitle, {
    yPercent: 30,
    opacity: 0,
    duration: 1.2,
    stagger: 0.12,
    ease: "expo.out"
  });

  if (typeof ScrollTrigger !== "undefined") {
    gsap.to(clouds, {
      yPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }
}
