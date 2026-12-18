import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="overflow-hidden px-5 pb-6 pt-16">
      <p data-slide aria-hidden className="display outline-text select-none whitespace-nowrap text-center text-[clamp(1.4rem,5.2vw,6.5rem)] opacity-40">
        {profile.first} {profile.last}
      </p>
      <p className="mono mt-6 text-center text-muted-foreground">© {new Date().getFullYear()} {profile.first} {profile.last} · Built with Next.js, GSAP & Motion</p>
    </footer>
  );
}
