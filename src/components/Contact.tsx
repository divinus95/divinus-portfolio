import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Contact() {
  const items = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Github, label: profile.githubHandle, href: profile.github },
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
  ];

  return (
    <section id="contact" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-primary">05 / Contact</p>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Let's build something <span className="text-gradient">reliable.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Open to engineering roles, contract work and collaboration. Reach out and
            let's talk about what you're building.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                target={it.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <it.icon size={20} />
                </span>
                <span className="truncate font-medium">{it.label}</span>
              </a>
            ))}
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block rounded-md bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
          >
            Send me an email
          </a>
        </motion.div>
      </div>

      <footer className="mx-auto mt-20 max-w-6xl border-t border-border px-6 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>
            Â© {new Date().getFullYear()} {profile.name}. Built in {profile.location}.
          </p>
          <div className="flex items-center gap-5">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary">
              <Github size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-primary">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
