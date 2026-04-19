document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.querySelector("[data-checkout-wrap]");
  const empty = document.querySelector("[data-checkout-empty]");
  if (!wrap || !empty) return;
  if ((window.cartApi?.count?.() || 0) === 0) {
    wrap.hidden = true;
    empty.hidden = false;
  }
});
