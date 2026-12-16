/**
 * Scroll animations (GSAP + ScrollTrigger).
 *
 * Nothing is hidden by CSS beforehand, so if this script fails or is
 * skipped, all content is simply visible. GSAP is downloaded on the
 * visitor's first scroll or interaction, and never when the visitor
 * has asked for reduced motion.
 */
export function initMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const events = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
  const start = () => {
    events.forEach((e) => window.removeEventListener(e, start));
    void setup();
  };
  events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
}

async function setup() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    // 1. About statement: words fill from light grey to ink as you scroll
    const words = gsap.utils.toArray<HTMLElement>("[data-fill-word]");
    const statement = document.querySelector("[data-fill-text]");
    if (words.length && statement) {
      gsap.fromTo(
        words,
        { color: "#d4d4d4" },
        {
          color: "#121212",
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: statement, start: "top 85%", end: "bottom 45%", scrub: true },
        },
      );
    }

    // 2. Hero photo halves drift in opposite directions
    const art = document.querySelector("[data-hero-art]");
    if (art) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: art, start: "top top", end: "bottom top", scrub: true } });
      tl.to("[data-hero-half='left'] img", { yPercent: 10, ease: "none" }, 0);
      tl.to("[data-hero-half='right'] img", { yPercent: -10, ease: "none" }, 0);
    }

    // 3. Image parallax
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.15 },
        {
          yPercent: 6,
          scale: 1.15,
          ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    // 4. Process steps come in one after another
    const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]");
    if (steps.length) {
      gsap.from(steps, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: steps[0], start: "top 85%", once: true },
      });
    }

    // 5. CTA lime arc turns slowly while in view
    const arc = document.querySelector("[data-cta-arc]");
    if (arc) {
      gsap.fromTo(
        arc,
        { rotate: -25 },
        { rotate: 15, ease: "none", scrollTrigger: { trigger: arc, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }

    // 6. Footer headline rises into view
    const big = document.querySelector("[data-footer-big]");
    if (big) {
      gsap.fromTo(
        big,
        { yPercent: 25 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: big, start: "top bottom", end: "top 55%", scrub: 0.6 } },
      );
    }
  });
}
