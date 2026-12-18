"use client";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/site";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 pb-28 md:pb-40">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mono mb-6">( Education )</p>
          <h2 className="display text-5xl md:text-8xl">Where I<br /><span className="outline-text">studied</span></h2>
        </div>
        <GraduationCap className="size-14 opacity-20 md:size-24" strokeWidth={1.25} />
      </div>

      <ul className="border-t border-border">
        {education.map((e, i) => (
          <motion.li
            key={e.degree}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group grid items-baseline gap-3 border-b border-border px-2 py-8 transition-colors duration-300 hover:bg-foreground hover:text-background md:grid-cols-[220px_1fr_auto] md:gap-10 md:px-6 md:py-10"
          >
            <span className="mono opacity-60">{e.year}</span>
            <div>
              <h3 className="display text-3xl md:text-5xl">{e.degree}</h3>
              <p className="serif mt-2 text-2xl opacity-80">{e.school} · {e.place}</p>
              <p className="mt-3 max-w-xl text-sm opacity-60 md:text-base">{e.note}</p>
            </div>
            <span className="display hidden text-6xl opacity-15 transition-opacity group-hover:opacity-40 md:block">0{i + 1}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
