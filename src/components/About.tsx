"use client";
import { useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect } from "react";
import { profile, stats } from "@/data/site";

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.18, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">{w}</motion.span>;
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => (el.textContent = String(Math.round(v)).padStart(2, "0")) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>00</span>;
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = profile.summary.split(" ");
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 md:py-40">
      <p className="mono mb-8 text-primary">( About )</p>
      <p ref={ref} className="text-3xl font-medium leading-[1.2] tracking-tight md:text-5xl">
        {words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
      </p>
      <dl className="mt-20 grid grid-cols-3 gap-6 border-t border-border pt-10">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="display text-5xl text-primary md:text-8xl"><Count to={s.value} /></dd>
            <dt className="mono mt-3 text-muted-foreground">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
