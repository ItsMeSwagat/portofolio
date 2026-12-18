"use client";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/site";

function Spot({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className="group relative h-full rounded-2xl"
    >
      {/* cursor-following spotlight */}
      <div aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(260px_circle_at_var(--x)_var(--y),rgb(10_10_10/.3),transparent_70%)]" />
      {children}
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-28 md:py-40">
      <p className="mono mb-6 text-primary">( Services )</p>
      <h2 className="display mb-14 text-5xl md:text-8xl">What I<br /><span className="outline-text">can do</span></h2>
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((s, i) => (
          <Spot key={s.title} i={i}>
            <Card className="relative h-full min-h-60 justify-between border border-border bg-card p-2">
              <CardContent className="flex h-full flex-col justify-between gap-12 p-6">
                <span className="mono text-muted-foreground">0{i + 1}</span>
                <div>
                  <h3 className="display text-3xl md:text-4xl">{s.title}</h3>
                  <p className="mt-3 max-w-md text-muted-foreground">{s.text}</p>
                </div>
              </CardContent>
            </Card>
          </Spot>
        ))}
      </div>
    </section>
  );
}
