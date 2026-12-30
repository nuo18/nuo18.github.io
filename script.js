// Auto-bind image lightbox to any project breakdown figure image or [data-lightbox-src]
(function () {
  const targets = document.querySelectorAll(".project-page figure img, [data-lightbox-src]");
  if (!targets.length) return;

  let lightbox = document.getElementById("lightbox");
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.setAttribute("aria-label", "Image preview");
    lightbox.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Close image preview">&times;</button>' +
      '<img id="lightbox-img" class="lightbox-img" src="" alt="" />';
    document.body.appendChild(lightbox);
  }

  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = lightbox.querySelector(".lightbox-close");
  let lastTrigger = null;

  function openLightbox(src, alt, trigger) {
    if (!src) return;
    lastTrigger = trigger;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
    lastTrigger?.focus();
    lastTrigger = null;
  }

  targets.forEach((el) => {
    if (el.tagName === "IMG") {
      el.setAttribute("tabindex", "0");
      el.setAttribute("title", "Click to enlarge");
      el.addEventListener("click", () => openLightbox(el.currentSrc || el.src, el.alt, el));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(el.currentSrc || el.src, el.alt, el);
        }
      });
    } else {
      el.addEventListener("click", () =>
        openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxAlt, el)
      );
    }
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
