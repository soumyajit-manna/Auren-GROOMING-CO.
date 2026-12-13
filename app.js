document.documentElement.classList.add("js-ready");

const premiumLoader = document.querySelector(".premium-loader");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loaderDuration = reducedMotion ? 300 : 1500;

const dismissLoader = () => {
  if (!premiumLoader) return;
  premiumLoader.classList.add("is-leaving");
  document.body.classList.remove("loading-lock");
  window.setTimeout(() => premiumLoader.remove(), reducedMotion ? 250 : 950);
};

if (document.readyState === "complete") {
  window.setTimeout(dismissLoader, loaderDuration);
} else {
  window.addEventListener("load", () => window.setTimeout(dismissLoader, loaderDuration), { once: true });
}

window.setTimeout(() => {
  document.body.classList.remove("loading-lock");
  if (premiumLoader) {
    premiumLoader.classList.add("is-leaving");
  }
}, 3200);

window.setTimeout(() => {
  if (premiumLoader) premiumLoader.remove();
}, 4200);

const siteHeader = document.querySelector(".site-header");
const updateHeader = () => {
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
};
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const revealSelectors = [
  ".promo-copy",
  ".promo-label",
  ".promo-code",
  ".promo-button",
  ".section-intro",
  ".about-copy",
  ".about-image",
  ".barbers-heading",
  ".reviews-heading",
  ".results-copy",
  ".gallery-wrap",
  ".booking-copy",
  ".appointment-form",
  ".opening-hours",
  ".quick-actions",
  ".location-panel",
  ".instagram-panel"
];

revealSelectors.forEach((selector, index) => {
  document.querySelectorAll(selector).forEach((element, elementIndex) => {
    element.classList.add("reveal");
    if (selector.includes("copy") || selector.includes("heading") && elementIndex === 0) {
      element.classList.add(index % 2 === 0 ? "reveal-left" : "reveal-right");
    }
  });
});

const revealGroups = [
  ".service-card",
  ".barber-card",
  ".review-card",
  ".transformation-pair",
  ".instagram-grid a"
];

revealGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add("reveal-card");
    element.style.setProperty("--reveal-delay", `${index * 90}ms`);
  });
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".reveal, .reveal-card").forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px" });

  document.querySelectorAll(".reveal, .reveal-card").forEach((element) => revealObserver.observe(element));
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-lock", !isOpen);
  });

  mainNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      document.body.classList.remove("menu-lock");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    const select = document.querySelector('select[name="service"]');
    select.value = card.dataset.service;
  });
});

document.querySelectorAll(".barber-card").forEach((card) => {
  card.querySelector(".barber-book").addEventListener("click", () => {
    document.querySelector('select[name="barber"]').value = card.dataset.barber;
  });
});

const gallery = document.querySelector(".gallery-wrap");
const galleryTrack = document.querySelector(".gallery-track");
const pairs = galleryTrack ? [...galleryTrack.children] : [];
let galleryIndex = 0;
const visiblePairs = () => window.matchMedia("(max-width: 640px)").matches ? 1.5 : window.matchMedia("(max-width: 1000px)").matches ? 2 : 3;
const updateGallery = () => {
  const gap = parseFloat(getComputedStyle(galleryTrack).columnGap) || 0;
  const pairWidth = pairs[0].getBoundingClientRect().width + gap;
  const maxIndex = Math.max(0, pairs.length - Math.floor(visiblePairs()));
  galleryIndex = Math.min(galleryIndex, maxIndex);
  galleryTrack.style.transform = `translateX(${-galleryIndex * pairWidth}px)`;
  gallery.querySelector(".gallery-prev").disabled = galleryIndex === 0;
  gallery.querySelector(".gallery-next").disabled = galleryIndex >= maxIndex;
};
if (gallery) {
  gallery.querySelector(".gallery-prev").addEventListener("click", () => {
    galleryIndex = Math.max(0, galleryIndex - 1);
    updateGallery();
  });
  gallery.querySelector(".gallery-next").addEventListener("click", () => {
    const maxIndex = Math.max(0, pairs.length - Math.floor(visiblePairs()));
    galleryIndex = Math.min(maxIndex, galleryIndex + 1);
    updateGallery();
  });
}
window.addEventListener("resize", () => {
  if (pairs.length) updateGallery();
});
if (pairs.length) updateGallery();

const videoModal = document.querySelector(".video-modal");
const watchButton = document.querySelector(".watch-button");
if (watchButton && videoModal) {
  watchButton.addEventListener("click", () => {
    videoModal.classList.add("is-open");
    videoModal.focus();
  });
  videoModal.addEventListener("click", () => videoModal.classList.remove("is-open"));
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (videoModal) videoModal.classList.remove("is-open");
    if (mainNav) mainNav.classList.remove("is-open");
    document.body.classList.remove("menu-lock");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    if (bookingModal && bookingModal.classList.contains("is-open")) closeBookingModal();
  }
});

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
if (dateInput) {
  dateInput.min = localDate;
  dateInput.value = localDate;
}

const appointmentForm = document.querySelector(".appointment-form");
const formFeedback = document.querySelector(".form-feedback");
const bookingModal = document.querySelector("#booking-modal");
const bookingWhatsapp = document.querySelector(".booking-whatsapp");

const closeBookingModal = () => {
  if (!bookingModal) return;
  bookingModal.classList.remove("is-open");
  bookingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-lock");
};

if (appointmentForm && bookingModal && bookingWhatsapp) {
  appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.classList.remove("is-error");
  if (!appointmentForm.reportValidity()) return;
  const booking = new FormData(appointmentForm);
  const service = booking.get("service");
  const barber = booking.get("barber");
  const time = booking.get("time");
  const date = new Date(`${booking.get("date")}T00:00:00`).toLocaleDateString(undefined, {
    month: "short", day: "numeric", year: "numeric"
  });
  formFeedback.textContent = `You're all set! ${service} with ${barber} on ${date} at ${time}.`;
  appointmentForm.querySelector(".form-submit").textContent = "Booking Confirmed ✓";

  bookingModal.querySelector('[data-summary="service"]').textContent = service;
  bookingModal.querySelector('[data-summary="barber"]').textContent = barber;
  bookingModal.querySelector('[data-summary="date"]').textContent = date;
  bookingModal.querySelector('[data-summary="time"]').textContent = time;

  const message = `Hi Auren Grooming Co., I want to book an appointment.\n\nService: ${service}\nBarber: ${barber}\nDate: ${date}\nTime: ${time}`;
  bookingWhatsapp.href = `https://wa.me/919382869803?text=${encodeURIComponent(message)}`;

  bookingModal.classList.add("is-open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-lock");
  bookingModal.querySelector(".booking-modal-close").focus();
});
}

document.querySelectorAll("[data-close-modal]").forEach((control) => {
  control.addEventListener("click", closeBookingModal);
});
