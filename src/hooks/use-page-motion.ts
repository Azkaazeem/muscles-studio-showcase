import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Shared premium motion system.
 * Attributes consumed from anywhere inside the returned root:
 *  - [data-hero]            staggered entrance for above-the-fold content
 *  - [data-hero-image]      hero image settles from a slow zoom, then scrubs on scroll
 *  - [data-reveal]          scroll reveal; value sets direction: up | left | right | scale
 *  - [data-stagger]         container whose children reveal one by one
 *  - [data-parallax]        image drifts slowly while its section scrolls past
 *  - [data-count]           animated number; data-count-suffix appends e.g. "+"
 *  - [data-split]           plain-text heading revealed word by word
 * Respects prefers-reduced-motion by doing nothing.
 */
export function usePageMotion() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const restore: Array<() => void> = [];
    const context = gsap.context(() => {
      const hero = gsap.utils.toArray<HTMLElement>("[data-hero]");
      if (hero.length) {
        gsap.from(hero, { y: 64, opacity: 0, duration: 1.1, stagger: 0.1, ease: "power3.out", delay: 0.15 });
      }

      gsap.utils.toArray<HTMLElement>("[data-hero-image]").forEach((img) => {
        const section = img.closest("section") ?? img.parentElement;
        gsap.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 2, ease: "power2.out" });
        gsap.to(img, { yPercent: 9, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
        const dir = item.dataset["reveal"] || "up";
        const vars: gsap.TweenVars = { opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 88%" } };
        if (dir === "left") vars.x = -64;
        else if (dir === "right") vars.x = 64;
        else if (dir === "scale") { vars.scale = 0.92; vars.y = 30; }
        else vars.y = 56;
        gsap.from(item, vars);
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(Array.from(group.children), { y: 48, opacity: 0, duration: 0.85, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: group, start: "top 86%" } });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
        gsap.set(img, { scale: 1.18 });
        gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = parseFloat(el.dataset["count"] || "0");
        const suffix = el.dataset["countSuffix"] ?? "";
        const state = { value: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(state, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => { el.textContent = `${Math.round(state.value)}${suffix}`; },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
        const original = heading.innerHTML;
        restore.push(() => { heading.innerHTML = original; });
        const words = (heading.textContent ?? "").split(/\s+/).filter(Boolean);
        heading.innerHTML = words.map((word) => `<span class="split-word">${word}</span>`).join(" ");
        gsap.from(heading.querySelectorAll(".split-word"), { y: 46, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 88%" } });
      });
    }, root);

    return () => {
      context.revert();
      restore.forEach((fn) => fn());
    };
  }, []);

  return root;
}
