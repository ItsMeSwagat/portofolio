"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { projects } from "@/data/site";

type P = (typeof projects)[number];

function Detail({ p }: { p: P }) {
  return (
    <motion.div
      key={p.title}
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`} className="group/shot block">
        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_30px_70px_-35px_rgb(0_0_0/.55)] transition-transform duration-500 group-hover/shot:-translate-y-1">
          <div className="flex items-center gap-2 border-b border-border bg-neutral-100 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-neutral-300" /><span className="size-2.5 rounded-full bg-neutral-300" /><span className="size-2.5 rounded-full bg-neutral-300" />
            <span className="mono ml-3 truncate !text-[0.62rem] !normal-case !tracking-normal text-neutral-500">{p.url}</span>
          </div>
          <Image src={p.img} alt={`${p.title} screenshot`} sizes="(min-width:768px) 560px, 90vw" className="aspect-[16/10] w-full object-cover object-top" />
        </div>
      </a>

      <div className="mt-6 flex items-center gap-3">
        <Badge variant="outline" className="rounded-full">{p.status}</Badge>
        <span className="mono text-muted-foreground">{p.category}</span>
      </div>
      <p className="mt-4 text-lg leading-relaxed">{p.overview}</p>

      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {p.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-foreground" /> {f}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mono mr-1 text-muted-foreground">{p.metaLabel}</span>
        {p.meta.map((m) => <Badge key={m} variant="secondary" className="rounded-full">{m}</Badge>)}
      </div>

      <a href={p.href} target="_blank" rel="noreferrer" className={cn(buttonVariants({ size: "lg" }), "mt-7 h-11 rounded-full px-6 text-base")}>
        {p.status === "Source" ? "View code" : "Visit site"} <ArrowUpRight />
      </a>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-5xl md:text-8xl">Selected<br /><span className="outline-text">work</span></h2>
        <p className="serif max-w-xs text-2xl text-muted-foreground">Case studies from products and sites I've worked on.</p>
      </header>

      <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <ul className="border-t border-border">
          {projects.map((p, i) => {
            const on = active === i;
            return (
              <li key={p.title} className="border-b border-border">
                <button
                  type="button" aria-expanded={on}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                  onFocus={() => setActive(i)} onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-5 py-6 text-left md:py-8"
                >
                  <span className="mono w-8 text-muted-foreground">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <motion.span animate={{ x: on ? 14 : 0, opacity: on ? 1 : 0.38 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className="display block text-3xl md:text-5xl">{p.title}</motion.span>
                    <span className="mono mt-2 block pl-0 text-muted-foreground md:pl-3.5">{p.category}</span>
                  </span>
                  <motion.span animate={{ rotate: on ? 0 : 45, opacity: on ? 1 : 0.3 }} className="grid size-11 shrink-0 place-items-center rounded-full border border-border">
                    <ArrowUpRight className="size-5" />
                  </motion.span>
                </button>
                {/* mobile: details open inline under the row */}
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div className="overflow-hidden md:hidden" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35 }}>
                      <div className="pb-8"><Detail p={p} /></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* desktop: sticky preview panel that swaps with the hovered project */}
        <div className="hidden md:block">
          <div className="sticky top-28">
            <AnimatePresence mode="wait"><Detail p={projects[active]} /></AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
