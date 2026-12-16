/**
 * Full-screen mobile menu, built on <dialog>.
 * showModal() gives us focus trapping, Escape to close and an inert background for free.
 */
export function initMenu() {
  const dialog = document.querySelector<HTMLDialogElement>("#mobile-menu");
  const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
  if (!dialog || !openBtn || typeof dialog.showModal !== "function") return;

  const root = document.documentElement;

  const open = () => {
    dialog.showModal();
    root.classList.add("menu-open");
    openBtn.setAttribute("aria-expanded", "true");
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener("close", () => {
    root.classList.remove("menu-open");
    openBtn.setAttribute("aria-expanded", "false");
  });

  openBtn.setAttribute("aria-expanded", "false");
  openBtn.addEventListener("click", open);
  dialog.querySelector("[data-menu-close]")?.addEventListener("click", close);

  // Close before jumping to a section, so the page can scroll.
  dialog.querySelectorAll<HTMLAnchorElement>("a[data-menu-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash?.startsWith("#")) return;
      event.preventDefault();
      close();
      document.querySelector(hash)?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      history.pushState(null, "", hash);
    });
  });

  // If the screen grows past the mobile breakpoint, close the menu.
  matchMedia("(min-width: 64rem)").addEventListener("change", (e) => {
    if (e.matches) close();
  });
}
