document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add-to-cart");
      if (id) window.cartApi?.add(id, 1);
      btn.disabled = true;
      const t = btn.textContent;
      btn.textContent = "Добавлено";
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = t;
      }, 1200);
    });
  });
});
