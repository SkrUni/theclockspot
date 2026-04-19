function formatMoney(n) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(n);
}

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector("[data-cart-rows]");
  const empty = document.querySelector("[data-cart-empty]");
  const main = document.querySelector("[data-cart-main]");
  const subEl = document.querySelector("[data-cart-subtotal]");
  const totalEl = document.querySelector("[data-cart-total]");

  function render() {
    const items = window.cartApi?.get() || [];
    if (!items.length) {
      if (main) main.style.display = "none";
      if (empty) empty.hidden = false;
      if (subEl) subEl.textContent = formatMoney(0);
      if (totalEl) totalEl.textContent = formatMoney(0);
      return;
    }
    if (empty) empty.hidden = true;
    if (main) main.style.display = "";

    let subtotal = 0;
    let html = "";
    for (const row of items) {
      const p = window.PRODUCTS?.find((x) => x.id === row.id);
      if (!p) continue;
      const line = p.price * row.qty;
      subtotal += line;
      html += `
        <div class="cart-row" data-cart-row="${escapeAttr(p.id)}">
          <div class="cart-row__thumb"><img src="${escapeAttr(p.image)}" alt="" width="100" height="100" loading="lazy" /></div>
          <div>
            <div style="font-weight:600;margin-bottom:4px">${escapeHtml(p.name)}</div>
            <div class="notice" style="margin:0">${escapeHtml(p.short)}</div>
          </div>
          <div class="qty">
            <button type="button" data-qty-dec="${escapeAttr(p.id)}" aria-label="Меньше">−</button>
            <input type="text" readonly value="${row.qty}" aria-label="Количество" />
            <button type="button" data-qty-inc="${escapeAttr(p.id)}" aria-label="Больше">+</button>
          </div>
          <div class="price-cell" style="font-weight:600;white-space:nowrap">${formatMoney(line)}</div>
        </div>`;
    }
    if (container) container.innerHTML = html;
    if (subEl) subEl.textContent = formatMoney(subtotal);
    if (totalEl) totalEl.textContent = formatMoney(subtotal);

    container?.querySelectorAll("[data-qty-dec]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-qty-dec");
        const line = items.find((x) => x.id === id);
        if (!line) return;
        window.cartApi?.setQty(id, line.qty - 1);
        render();
      });
    });
    container?.querySelectorAll("[data-qty-inc]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-qty-inc");
        const line = items.find((x) => x.id === id);
        if (!line) return;
        window.cartApi?.setQty(id, line.qty + 1);
        render();
      });
    });
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function escapeAttr(s) {
    return String(s).replace(/"/g, "&quot;");
  }

  render();
  window.addEventListener("cartchange", render);
});
