// Image lightbox for clickable project screenshots
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
let lastTrigger = null;

function openLightbox(trigger) {
  if (!lightbox || !lightboxImg) return;
  lastTrigger = trigger;
  lightboxImg.src = trigger.dataset.lightboxSrc;
  lightboxImg.alt = trigger.dataset.lightboxAlt || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  document.body.style.overflow = "";
  lastTrigger?.focus();
  lastTrigger = null;
}

document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(btn));
});

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
