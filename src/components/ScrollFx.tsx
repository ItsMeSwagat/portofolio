"use client";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Page-wide GSAP effects: heading reveals, footer slide, magnetic buttons, scroll-speed marquee. */
export default function ScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("h2.display").forEach((h) =>
        gsap.from(h, {
          yPercent: 35, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power4.out",
          scrollTrigger: { trigger: h, start: "top 88%", toggleActions: "play none none reverse" },
        }),
      );

      gsap.fromTo("[data-slide]", { xPercent: 8 }, {
        xPercent: -8, ease: "none",
        scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: true },
      });

      // marquee speeds up while you scroll, then eases back
      const proxy = { r: 1 };
      const apply = () => document.querySelectorAll(".marquee").forEach((el) => el.getAnimations().forEach((a) => (a.playbackRate = proxy.r)));
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 500, 5);
          gsap.to(proxy, { r: 1 + v, duration: 0.25, overwrite: true, onUpdate: apply, onComplete: () => { gsap.to(proxy, { r: 1, duration: 1.2, onUpdate: apply }); } });
        },
      });

      // Projects pins after this runs, so recompute trigger positions once everything is mounted
      const t = setTimeout(() => ScrollTrigger.refresh(), 400);

      // magnetic buttons
      const cleanups = gsap.utils.toArray<HTMLElement>("[data-magnetic]").map((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
        const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.35); y((e.clientY - r.top - r.height / 2) * 0.35);
        };
        const leave = () => { x(0); y(0); };
        el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
        return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
      });
      return () => { clearTimeout(t); cleanups.forEach((c) => c()); };
    });
  }, []);
  return null;
}
