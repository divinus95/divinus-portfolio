import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { profile, stats } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
      <div
        className="absolute inset-0"
        aria-hidden
        style={{ background: "var(--hero-overlay)" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-hero-border bg-hero-card px-4 py-1.5 text-xs font-medium text-hero-muted backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Available for new opportunities
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-hero-foreground sm:text-6xl md:text-7xl">
            {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
            <span className="text-gradient">{profile.name.split(" ").slice(2).join(" ")}</span>
          </h1>

          <p className="mt-4 font-mono text-base text-primary sm:text-lg">
            {profile.title}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-hero-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-md border border-hero-border bg-hero-card px-6 py-3 text-sm font-semibold text-hero-foreground backdrop-blur transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-hero-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-primary" /> {profile.location}
            </span>
            <div className="flex items-center gap-4">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-primary">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-primary">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-primary">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hero-border bg-hero-border sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-hero-card p-5 backdrop-blur">
              <div className="font-display text-3xl font-bold text-primary">{s.value}</div>
              <div className="mt-1 text-xs text-hero-muted">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-hero-muted"
        aria-label="Scroll down"
      >
        <ArrowDown className="animate-bounce" size={22} />
      </a>
    </section>
  );
}
