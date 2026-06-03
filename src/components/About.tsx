import { motion } from "framer-motion";
import { GraduationCap, Server, Code2, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "AI Engineering",
    text: "Building AI-powered services with Python & FastAPI — LLM integrations, RAG pipelines and vector search.",
  },
  {
    icon: Server,
    title: "DevOps & Cloud",
    text: "Kubernetes, Docker, Terraform and CI/CD pipelines across Azure and AWS.",
  },
  {
    icon: Code2,
    title: "Full-Stack Builder",
    text: "Backend services in .NET, FastAPI, Node.js and Spring Boot with React on the front.",
  },
  {
    icon: GraduationCap,
    title: "BSc Computer Science",
    text: "Computer Science & Engineering, University of Mines and Technology (UMaT).",
  },
];


export function About() {
  return (
    <section id="about" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-sm text-primary">01 / About</p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Engineering that gets <span className="text-gradient">shipped.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              I'm a Computer Scientist and Software Engineer who pairs a methodical,
              problem-solving mindset with a deep appreciation for collective effort.
              From core banking integrations to streaming platforms and ERP systems,
              I've built and supported software across banking, telecom and enterprise.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Lately I've been focused on AI engineering — designing Python and
              FastAPI services that put large language models, retrieval-augmented
              generation and vector search to work. Whether I'm orchestrating
              Kubernetes clusters or shipping an AI product, I care about
              reliability, clean delivery and real outcomes.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary/50"
              >
                <h.icon className="text-primary" size={26} />
                <h3 className="mt-4 font-display text-lg font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
