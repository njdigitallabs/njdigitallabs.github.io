// Copyright 2026 NJ Digital Labs. All rights reserved.
// Light / dark mode for every page, and small popups. Light is the default.
// Only the chosen mode is saved, on the visitor's own device. Nothing is sent.
(function () {
  const KEY = "nj.theme";
  const root = document.documentElement;
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

  function apply(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#0f1320" : "#f5f7fd";
    const b = document.querySelector(".mode");
    if (b) b.setAttribute("aria-pressed", dark);
  }

  // Runs in the head, so the page never flashes in the wrong mode.
  apply(saved() === "dark");

  document.addEventListener("DOMContentLoaded", () => {
    const bar = document.querySelector(".top .wrap");
    if (bar) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mode";
      b.title = "Light or dark mode";
      b.setAttribute("aria-label", "Dark mode");
      b.innerHTML = `<svg class="moon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor"/></svg>
        <svg class="sun" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="currentColor"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
      b.onclick = () => {
        const dark = root.dataset.theme !== "dark";
        try { localStorage.setItem(KEY, dark ? "dark" : "light"); } catch {}
        apply(dark);
      };
      bar.append(b);
      apply(root.dataset.theme === "dark");
    }

    // A button or link with data-popup="id" opens that <dialog>. A hidden one is shown only
    // when it can work.
    document.querySelectorAll("[data-popup]").forEach((b) => {
      const box = document.getElementById(b.dataset.popup);
      if (!box || !box.showModal) return;
      b.hidden = false;
      b.onclick = (e) => {
        e.preventDefault();
        box.showModal();
      };
      box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
    });
  });

  // The same mode in other open tabs.
  addEventListener("storage", (e) => { if (e.key === KEY) apply(e.newValue === "dark"); });
})();
