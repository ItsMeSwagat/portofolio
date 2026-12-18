"use client";
import { useRef } from "react";
import { motion } from "motion/react";
import { Download } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { profile, timeline } from "@/data/site";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".tl-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl-list", start: "top 65%", end: "bottom 65%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 50, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } });
        gsap.from(el.querySelector(".tl-dot"), { scale: 0, duration: 0.5, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 72%", toggleActions: "play none none reverse" } });
      });
    });
  }, { scope: root });

  return (
    <section id="experience" ref={root} className="overflow-x-clip">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-28 md:py-40 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-20">
        {/* sticky intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono mb-6">( Experience )</p>
          <h2 className="display text-5xl md:text-7xl">Where I've<br /><span className="outline-text">been</span></h2>
          <p className="serif mt-6 text-2xl text-muted-foreground">From first internship to full stack engineer in under three years.</p>
          <a href={profile.cv} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", className: "mt-8 h-11 rounded-full px-6 text-base" })}>
            <Download /> Download CV
          </a>
        </div>

        {/* timeline */}
        <div className="tl-list relative min-w-0 pl-8 md:pl-12">
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-border md:left-[11px]" />
          <div className="tl-line absolute bottom-0 left-[7px] top-2 w-px origin-top bg-foreground md:left-[11px]" />
          <ul className="space-y-8">
            {timeline.map((t, i) => (
              <li key={t.org + t.year} className="tl-item relative">
                <span className={`tl-dot absolute -left-8 top-8 grid size-4 place-items-center rounded-full border-2 border-foreground md:-left-12 md:size-6 ${t.current ? "bg-foreground" : "bg-background"}`}>
                  {t.current && <span className="absolute inset-0 rounded-full bg-foreground [animation:ping-soft_1.8s_ease-out_infinite]" />}
                </span>
                <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
                  <Card className="gap-0 border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-xl md:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant={t.kind === "Education" ? "outline" : "default"} className="rounded-full">{t.kind}</Badge>
                      {t.current && <Badge variant="secondary" className="rounded-full">Current</Badge>}
                      <span className="mono ml-auto text-muted-foreground">{t.year}</span>
                    </div>
                    <div className="mt-5 flex min-w-0 items-baseline gap-4">
                      <span className="display text-4xl opacity-20 md:text-5xl">0{i + 1}</span>
                      <div>
                        <h3 className="display text-2xl md:text-3xl">{t.org}</h3>
                        <p className="serif mt-1 text-xl text-muted-foreground md:text-2xl">{t.role}</p>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground md:text-base">
                      {t.points.map((p) => (
                        <li key={p} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-[2px] bg-foreground" />{p}</li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {t.tags.map((tag) => <Badge key={tag} variant="secondary" className="rounded-full">{tag}</Badge>)}
                    </div>
                  </Card>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
