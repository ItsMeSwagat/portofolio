"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa6";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { profile } from "@/data/site";

const socials = [[FaLinkedinIn, profile.linkedin, "LinkedIn"], [FaGithub, profile.github, "GitHub"], [FaFacebookF, profile.facebook, "Facebook"]] as const;

export default function Contact() {
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      const res = await fetch("https://formspree.io/f/mgejavkd", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.errors?.[0]?.message ?? "Could not send right now, try again later.");
      form.reset();
      toast.success("Message sent — I'll be in touch soon.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="relative bg-primary py-28 text-primary-foreground md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2">
        <div>
          <p className="mono mb-6">( Contact )</p>
          <h2 className="display text-6xl md:text-8xl">Let's<br />build<br /><span className="serif lowercase [font-stretch:100%] tracking-normal">something.</span></h2>
          <p className="mt-6 max-w-md text-lg opacity-80">Got a product to ship or a team that needs a frontend developer? Say hello, I'd love to hear about it.</p>
          <ul className="mt-8 space-y-3 text-lg font-medium">
            <li><a className="inline-flex items-center gap-3 underline-offset-4 hover:underline" href={`mailto:${profile.email}`}><Mail className="size-5" />{profile.email}</a></li>
            <li className="inline-flex items-center gap-3"><MapPin className="size-5" />{profile.location}</li>
          </ul>
          <ul className="mt-8 flex gap-3">
            {socials.map(([Icon, href, name]) => (
              <motion.li key={name} whileHover={{ y: -6, rotate: -6 }}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid size-12 place-items-center rounded-full bg-primary-foreground text-primary"><Icon size={20} /></a>
              </motion.li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="space-y-5 rounded-3xl bg-background p-6 text-foreground md:p-8">
          <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" name="email" placeholder="you@company.com" required autoComplete="email" className="h-11" /></div>
          <div className="space-y-2"><Label htmlFor="subject">Subject</Label><Input id="subject" name="subject" placeholder="What's it about?" required className="h-11" /></div>
          <div className="space-y-2"><Label htmlFor="message">Message</Label><Textarea id="message" name="message" rows={6} placeholder="Tell me a bit about the project…" required /></div>
          <Button type="submit" disabled={sending} className="h-12 w-full rounded-full text-base">
            {sending ? "Sending…" : <>Send message <Send /></>}
          </Button>
        </form>
      </div>
    </section>
  );
}
