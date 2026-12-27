// Light/dark switch. Starts out light, even on a device set to dark, because
// light is easier to read here. Once someone picks a side, it's remembered in a
// cookie for a year. Runs in <head>, before the page is drawn, so it never
// flashes the wrong colors.
(() => {
  const current = () => (document.cookie.match(/(?:^|; )theme=(light|dark)/) || [])[1] || "light";

  function apply() {
    const theme = current();
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector(".theme");
    if (!button) return;
    button.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", button.title);
    button.hidden = false;
  }

  apply();
  addEventListener("pageshow", apply); // Also covers coming back with the Back button
  addEventListener("DOMContentLoaded", () => {
    apply();
    document.querySelector(".theme").addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
      apply();
    });
  });
})();
