(function () {
  const KEY = "logicclock_cart_v1";

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("cartchange"));
  }

  function findProduct(id) {
    const list = window.PRODUCTS || [];
    return list.find((p) => p.id === id);
  }

  window.cartApi = {
    get() {
      return read();
    },

    count() {
      return read().reduce((s, i) => s + (i.qty || 0), 0);
    },

    total() {
      return read().reduce((s, i) => {
        const p = findProduct(i.id);
        return s + (p ? p.price * i.qty : 0);
      }, 0);
    },

    add(id, qty) {
      const q = Math.max(1, parseInt(qty, 10) || 1);
      const items = read();
      const ex = items.find((x) => x.id === id);
      if (ex) ex.qty += q;
      else items.push({ id, qty: q });
      write(items);
    },

    setQty(id, qty) {
      const q = Math.max(0, parseInt(qty, 10) || 0);
      let items = read();
      if (q === 0) items = items.filter((x) => x.id !== id);
      else {
        const ex = items.find((x) => x.id === id);
        if (ex) ex.qty = q;
        else items.push({ id, qty: q });
      }
      write(items);
    },

    remove(id) {
      write(read().filter((x) => x.id !== id));
    },

    clear() {
      write([]);
    },
  };

  function updateBadges() {
    const n = window.cartApi.count();
    document.querySelectorAll("[data-cart-badge]").forEach((el) => {
      el.textContent = n > 0 ? String(n) : "";
      el.dataset.count = String(n);
    });
  }

  window.addEventListener("cartchange", updateBadges);
  document.addEventListener("DOMContentLoaded", updateBadges);
})();
