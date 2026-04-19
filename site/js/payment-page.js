document.addEventListener("DOMContentLoaded", () => {
  const items = window.cartApi?.get() || [];
  if (!items.length) {
    window.location.replace("cart.html");
    return;
  }

  const draft = window.orderDraftApi?.load();
  const holder = document.querySelector("[data-order-shipping]");
  if (holder && draft) {
    holder.innerHTML = [
      draft.name && `<div>${escapeHtml(draft.name)}</div>`,
      draft.phone && `<div>${escapeHtml(draft.phone)}</div>`,
      draft.email && `<div>${escapeHtml(draft.email)}</div>`,
      draft.city && draft.address &&
        `<div>${escapeHtml(draft.city + ", " + draft.address)}</div>`,
    ]
      .filter(Boolean)
      .join("");
  }

  const lines = document.querySelector("[data-order-lines]");
  if (lines && window.PRODUCTS && window.cartApi) {
    const items = window.cartApi.get();
    let html = "";
    for (const row of items) {
      const p = window.PRODUCTS.find((x) => x.id === row.id);
      if (!p) continue;
      const sub = p.price * row.qty;
      html += `<div class="order-line"><span>${escapeHtml(p.name)} × ${row.qty}</span><span>${formatMoney(
        sub
      )}</span></div>`;
    }
    lines.innerHTML = html || '<p class="notice">Корзина пуста.</p>';
    const tot = document.querySelector("[data-order-total]");
    if (tot) tot.textContent = formatMoney(window.cartApi.total());
  }

  const form = document.querySelector("[data-payment-form]");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    window.cartApi?.clear();
    window.orderDraftApi?.clear();
    window.location.href = "success.html";
  });
});

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function formatMoney(n) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(n);
}
