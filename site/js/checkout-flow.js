(function () {
  const DRAFT = "logicclock_order_draft_v1";

  window.orderDraftApi = {
    save(data) {
      sessionStorage.setItem(DRAFT, JSON.stringify(data));
    },
    load() {
      try {
        const raw = sessionStorage.getItem(DRAFT);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
    clear() {
      sessionStorage.removeItem(DRAFT);
    },
  };

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("[data-checkout-form]");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      window.orderDraftApi.save({
        name: String(fd.get("name") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        city: String(fd.get("city") || "").trim(),
        address: String(fd.get("address") || "").trim(),
        comment: String(fd.get("comment") || "").trim(),
      });
      window.location.href = "payment.html";
    });
  });
})();
