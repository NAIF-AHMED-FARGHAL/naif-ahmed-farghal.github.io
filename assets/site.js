"use strict";
// Update presentation dates only. Contract dates and project history must be edited when facts change.
(() => {
  const year = new Date().getFullYear();
  if (Number.isInteger(year) && year >= 2026 && year < 2200) {
    document.querySelectorAll("[data-current-year]").forEach(el => { el.textContent = String(year); });
  }
})();
