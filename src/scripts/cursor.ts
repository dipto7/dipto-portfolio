/**
 * Lime circle that follows the mouse over the projects grid.
 * Only on devices with a real pointer and when motion is allowed.
 */
export function initCursor() {
  const area = document.querySelector<HTMLElement>("[data-cursor-area]");
  const dot = document.querySelector<HTMLElement>("[data-cursor]");
  if (!area || !dot) return;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let x = 0;
  let y = 0;
  let cx = 0;
  let cy = 0;
  let raf = 0;
  let visible = false;
  const half = () => dot.offsetWidth / 2;

  const tick = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    dot.style.transform = `translate3d(${cx - half()}px, ${cy - half()}px, 0) scale(${visible ? 1 : 0.4})`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 || visible ? requestAnimationFrame(tick) : 0;
  };

  const move = (e: PointerEvent) => {
    const r = area.getBoundingClientRect();
    x = e.clientX - r.left;
    y = e.clientY - r.top;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  area.querySelectorAll<HTMLElement>(".project").forEach((card) => {
    card.addEventListener("pointerenter", (e) => {
      const r = area.getBoundingClientRect();
      if (!visible) {
        cx = x = e.clientX - r.left;
        cy = y = e.clientY - r.top;
      }
      visible = true;
      dot.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    });
    card.addEventListener("pointerleave", () => {
      visible = false;
      dot.style.opacity = "0";
    });
  });

  area.addEventListener("pointermove", move);
  dot.style.transition = "opacity 0.3s ease";
}
