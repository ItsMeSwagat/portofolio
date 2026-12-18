"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import me from "@/assets/me-cutout.png";
import { profile, stats } from "@/data/site";

function Chars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className="block overflow-hidden whitespace-nowrap pb-[0.06em]">
      {text.split("").map((c, i) => (
        <span key={i} className={`char inline-block will-change-transform ${className}`}>{c}</span>
      ))}
    </span>
  );
}

const chips = [
  { t: "React", cls: "-left-5 top-[18%]", d: 0 },
  { t: "Next.js", cls: "-right-4 top-[34%]", d: 1.2 },
  { t: "TypeScript", cls: "-left-8 top-[52%]", d: 2.1 },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 }), sy = useSpring(my, { stiffness: 80, damping: 18 });
  const photoX = useTransform(sx, (v) => v * -14), photoY = useTransform(sy, (v) => v * -8);
  const gridX = useTransform(sx, (v) => v * 20), gridY = useTransform(sy, (v) => v * 20);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.set("[data-hero]", { opacity: 1 })
        .from(".char", { yPercent: 115, rotate: 5, duration: 1.1, stagger: 0.05 })
        .from("[data-card]", { y: 60, opacity: 0, duration: 1.2 }, 0.1)
        .from("[data-photo]", { yPercent: 14, opacity: 0, duration: 1.2 }, 0.4)
        .from("[data-fade]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, "-=0.8");
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set("[data-hero]", { opacity: 1 }); });
  }, { scope: root });

  return (
    <section
      id="top" ref={root}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative isolate overflow-hidden bg-[#0a0a0a] pt-28 pb-14 text-white"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_42%,rgb(255_255_255/.16),transparent_52%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12" data-hero style={{ opacity: 0 }}>
        <div className="lg:col-span-7">
          <div data-fade className="mono mb-8 flex items-center gap-3 !text-[0.7rem]">
            <span className="h-px w-10 bg-white" /> Full stack engineer · Kathmandu
          </div>
          <h1 className="display text-[clamp(2.8rem,7.6vw,7.6rem)] leading-[0.88]">
            <Chars text={profile.first} />
            <Chars text={profile.last} className="outline-text [-webkit-text-stroke-color:#fff]" />
          </h1>
          <p data-fade className="serif mt-8 max-w-lg text-3xl leading-tight text-white/90 md:text-4xl">
            I build fast, polished web apps: <span className="underline decoration-white/30 underline-offset-8">pixel-perfect</span> front ends and the APIs behind them.
          </p>
          <div data-fade className="mt-9 flex flex-wrap gap-3">
            <a data-magnetic href="#projects" className={buttonVariants({ size: "lg", className: "h-12 rounded-full bg-white px-7 text-base !text-black hover:bg-white/85" })}>
              See my work <ArrowUpRight />
            </a>
            <a data-magnetic href="#contact" className={buttonVariants({ variant: "outline", size: "lg", className: "h-12 rounded-full border-white/30 bg-transparent px-7 text-base !text-white hover:bg-white/10" })}>
              Get in touch
            </a>
          </div>
          <dl data-fade className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/15 pt-6">
            {stats.map((s) => (
              <div key={s.label} className="pr-4">
                <dt className="display text-4xl md:text-5xl">{s.value}{s.value === 3 ? "+" : ""}</dt>
                <dd className="mono mt-1 !text-[0.6rem] leading-snug text-white/55">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-[min(84vw,460px)] lg:col-span-5 lg:mr-0 lg:w-full" data-card>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[#161616] ring-1 ring-white/15">
            <motion.div
              aria-hidden style={{ x: gridX, y: gridY }}
              className="absolute -inset-10 opacity-30 [background-image:linear-gradient(rgb(255_255_255/.14)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.14)_1px,transparent_1px)] [background-size:44px_44px]"
            />
            <span aria-hidden className="display absolute left-5 top-4 text-6xl text-white/10 md:text-7xl">S.S</span>
            <motion.div style={{ x: photoX, y: photoY }} data-photo className="absolute inset-x-0 bottom-0 flex justify-center">
              <Image src={me} alt="Swagat Shrestha" priority quality={95} sizes="(min-width:1024px) 460px, 84vw" className="h-auto w-[88%]" />
            </motion.div>
          </div>

          {chips.map((c) => (
            <motion.div key={c.t} className={`absolute z-10 ${c.cls}`} animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, delay: c.d, repeat: Infinity, ease: "easeInOut" }}>
              <Badge className="h-8 rounded-full border-0 bg-white px-4 text-sm text-black shadow-lg">{c.t}</Badge>
            </motion.div>
          ))}

          <div className="absolute -bottom-5 left-4 z-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-black shadow-xl md:left-6">
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 rounded-full bg-black [animation:ping-soft_1.8s_ease-out_infinite]" />
              <span className="relative size-2.5 rounded-full bg-black" />
            </span>
            <div>
              <p className="display text-sm">Full Stack Engineer</p>
              <p className="flex items-center gap-1 text-xs text-black/60"><MapPin className="size-3" /> Dobaato · Kathmandu</p>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll down" className="mono absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-white/50 transition-colors hover:text-white xl:flex">
        Scroll <ArrowDown className="size-3 animate-bounce" />
      </a>
    </section>
  );
}
