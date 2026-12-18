import type { IconType } from "react-icons";
import { SiReact, SiNextdotjs, SiTypescript, SiRedux, SiTailwindcss, SiMongodb, SiMysql, SiFigma, SiJavascript, SiGit, SiNestjs, SiDocker, SiPostgresql } from "react-icons/si";

const row1: [string, IconType][] = [["React", SiReact], ["Next.js", SiNextdotjs], ["TypeScript", SiTypescript], ["Redux", SiRedux], ["NestJS", SiNestjs], ["Tailwind", SiTailwindcss]];
const row2: [string, IconType][] = [["MongoDB", SiMongodb], ["MySQL", SiMysql], ["PostgreSQL", SiPostgresql], ["Figma", SiFigma], ["JavaScript", SiJavascript], ["Docker", SiDocker], ["Git", SiGit]];

function Row({ items, reverse = false }: { items: [string, IconType][]; reverse?: boolean }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <ul className={`marquee flex w-max gap-3 py-1.5 ${reverse ? "[animation-direction:reverse]" : ""}`}>
      {loop.map(([name, Icon], i) => (
        <li key={i} className="flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium">
          <Icon className="size-4" /> {name}
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div aria-hidden className="relative z-10 space-y-1 overflow-hidden border-y border-border py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <Row items={row1} />
      <Row items={row2} reverse />
    </div>
  );
}
