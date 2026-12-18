"use client";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Download, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { profile } from "@/data/site";

const links = [["About", "#about"], ["Work", "#projects"], ["Skills", "#skills"], ["Services", "#services"], ["Experience", "#experience"], ["Contact", "#contact"]] as const;

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
  });

  return (
    <motion.header
      animate={{ y: hidden ? -90 : 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav className="flex w-full max-w-4xl items-center gap-2 rounded-full border border-border bg-background/70 py-2 pl-5 pr-2 backdrop-blur-xl">
        <a href="#top" className="display mr-auto text-xl">S<span className="text-primary">.</span>S</a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">{l}</a>
            </li>
          ))}
        </ul>
        <a data-magnetic href={profile.cv} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", className: "rounded-full px-4 max-md:hidden" })}>
          <Download /> Resume
        </a>
        <Sheet>
          <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="rounded-full md:hidden" aria-label="Menu" />}>
            <Menu />
          </SheetTrigger>
          <SheetContent side="right">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <ul className="mt-16 flex flex-col gap-1 px-6">
              {links.map(([l, h]) => (
                <li key={h}>
                  <SheetClose render={<a href={h} className="display block py-3 text-4xl" />}>{l}</SheetClose>
                </li>
              ))}
              <li className="mt-4">
                <a href={profile.cv} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg" })}>Resume</a>
              </li>
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
