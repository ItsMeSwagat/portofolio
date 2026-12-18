"use client";
import type { IconType } from "react-icons";
import { motion } from "motion/react";
import { SiReact, SiNextdotjs, SiMongodb, SiMysql, SiJavascript, SiTailwindcss, SiFigma, SiGit, SiRedux, SiTypescript, SiBootstrap, SiJira, SiZoho, SiNestjs, SiDocker, SiPostgresql } from "react-icons/si";
import { skillGroups } from "@/data/site";

const icons: Record<string, IconType> = {
  React: SiReact, "Next.js": SiNextdotjs, JavaScript: SiJavascript, TypeScript: SiTypescript, Redux: SiRedux,
  "Tailwind CSS": SiTailwindcss, Bootstrap: SiBootstrap, Git: SiGit, Figma: SiFigma, Jira: SiJira, NestJS: SiNestjs, Docker: SiDocker, Zoho: SiZoho,
  MongoDB: SiMongodb, MySQL: SiMysql, PostgreSQL: SiPostgresql,
};

export default function Skills() {
  // light section on purpose: breaks up the dark page
  return (
    <section id="skills" className="relative bg-[#0a0a0a] py-28 text-[#ffffff] md:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-6xl md:text-9xl">The<br />toolkit</h2>
          <p className="serif max-w-sm text-2xl text-[#ffffff]/70">The tools I trust to turn an idea into something people love to click.</p>
        </div>
        <div className="space-y-12">
          {skillGroups.map((g) => (
            <div key={g.label} className="grid gap-4 md:grid-cols-[10rem_1fr]">
              <p className="mono pt-3 text-[#ffffff]/60">{g.label}</p>
              <ul className="flex flex-wrap gap-3">
                {g.items.map((s, i) => {
                  const Icon = icons[s];
                  return (
                    <motion.li
                      key={s}
                      initial={{ opacity: 0, y: 30, rotate: -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                      viewport={{ once: true, margin: "-10%" }} transition={{ delay: i * 0.05, type: "spring", stiffness: 140, damping: 16 }}
                      whileHover={{ y: -8, rotate: i % 2 ? 2 : -2, scale: 1.04 }}
                      className="flex cursor-default items-center gap-3 rounded-2xl border-2 border-[#ffffff] bg-white/5 px-5 py-4 shadow-[4px_4px_0_#ffffff] transition-colors hover:bg-white hover:text-[#0a0a0a]"
                    >
                      <Icon className="size-6" /><span className="display text-xl md:text-2xl">{s}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
