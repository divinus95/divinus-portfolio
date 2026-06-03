import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

const description =
  "Isaac Divinus Kwarteng â€” Software & DevOps Engineer specializing in .NET, cloud infrastructure, Kubernetes and full-stack development.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Isaac Divinus Kwarteng â€” Software & DevOps Engineer" },
      { name: "description", content: description },
      { property: "og:title", content: "Isaac Divinus Kwarteng â€” Software & DevOps Engineer" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
