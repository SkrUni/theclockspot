/** Слайдер на главной */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-product-slider]");
  if (!root || !window.PRODUCTS || !window.PRODUCTS.length) return;

  const slides = window.PRODUCTS.map((p) => ({
    src: p.image,
    alt: p.name,
  }));

  const img = root.querySelector("[data-slider-img]");
  const prev = root.querySelector("[data-slider-prev]");
  const next = root.querySelector("[data-slider-next]");
  const curEl = root.querySelector("[data-slider-current]");
  const totalEl = root.querySelector("[data-slider-total]");
  let i = 0;

  function show() {
    if (!img) return;
    img.src = slides[i].src;
    img.alt = slides[i].alt;
    if (curEl) curEl.textContent = String(i + 1).padStart(2, "0");
    if (totalEl) totalEl.textContent = String(slides.length).padStart(2, "0");
  }

  prev?.addEventListener("click", () => {
    i = (i - 1 + slides.length) % slides.length;
    show();
  });

  next?.addEventListener("click", () => {
    i = (i + 1) % slides.length;
    show();
  });

  show();
});
