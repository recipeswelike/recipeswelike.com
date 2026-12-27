// Light/dark switch. Follows the device's own setting until someone picks the
// other one, which is remembered in a cookie for a year. Switching back to what
// the device uses forgets the pick, so the site follows the device again. Runs
// in <head>, before the page is drawn, so it never flashes the wrong colors.
(() => {
  const device = matchMedia("(prefers-color-scheme: dark)");
  const deviceTheme = () => (device.matches ? "dark" : "light");
  const current = () => (document.cookie.match(/(?:^|; )theme=(light|dark)/) || [])[1] || deviceTheme();

  function apply() {
    const theme = current();
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector(".theme");
    if (!button) return;
    button.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", button.title);
    button.hidden = false;
  }

  function pick(theme) {
    const age = theme === deviceTheme() ? 0 : 31536000; // 0 forgets the pick
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `theme=${theme}; Path=/; Max-Age=${age}; SameSite=Lax${secure}`;
    apply();
  }

  apply();
  addEventListener("pageshow", apply); // Also covers coming back with the Back button
  device.addEventListener("change", apply); // Such as a phone that goes dark at sunset
  addEventListener("DOMContentLoaded", () => {
    apply();
    document.querySelector(".theme").addEventListener("click", () => pick(current() === "dark" ? "light" : "dark"));
    // The words "light" and "dark" on the privacy page
    document.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => pick(b.dataset.pick)));
  });
})();
