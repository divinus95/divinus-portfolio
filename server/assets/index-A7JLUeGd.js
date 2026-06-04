import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useState, useEffect } from "react";
import { ChevronRight, Check, Circle, Sun, Moon, Wand2, X, Menu, MapPin, Github, Linkedin, Mail, ArrowDown, Sparkles, Server, Code2, GraduationCap, ArrowUpRight, Phone } from "lucide-react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { u as useTheme } from "./router-CJGaZWdy.js";
import { motion } from "framer-motion";
import "@tanstack/react-query";
import "@tanstack/react-router";
const profile = {
  name: "Isaac Divinus Kwarteng",
  title: "Software, DevOps & AI Engineer",
  tagline: "Pragmatic, result-oriented Computer Scientist building reliable backend systems, cloud infrastructure, and AI-powered products with Python, FastAPI, .NET and React.",
  location: "Accra, Ghana",
  email: "kwarteng.divinus@gmail.com",
  phone: "+233 24 848 0300",
  github: "https://github.com/divinus95",
  githubHandle: "@divinus95",
  linkedin: "https://www.linkedin.com/in/isaac-divinus-kwarteng"
};
const stats = [
  { value: "5+", label: "Years building software" },
  { value: "6", label: "Engineering roles" },
  { value: "3", label: "Countries delivered for" },
  { value: "∞", label: "Systems shipped" }
];
const skillGroups = [
  {
    title: "AI Engineering",
    items: ["Python", "FastAPI", "LLMs", "RAG", "OpenAI API", "LangChain", "Vector DBs", "Prompt Engineering"]
  },
  {
    title: "DevOps & Cloud",
    items: ["Azure", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Helm", "NGINX", "Linux"]
  },
  {
    title: "Languages",
    items: ["Python", "C#", "Java", "JavaScript", "Golang"]
  },
  {
    title: "Backend",
    items: [".NET", "FastAPI", "Node.js", "Spring Boot", ".NET Web API", "REST APIs"]
  },
  {
    title: "Frontend",
    items: ["ReactJS", "Tailwind CSS", "Bootstrap", "CSS", ".NET MVC"]
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MS SQL Server", "MongoDB"]
  },
  {
    title: "Platforms & Tools",
    items: ["Acumatica ERP", "ASP.NET Zero", "Azure DevOps", "Git", "Postman"]
  }
];
const experience = [
  {
    role: "Software Engineer",
    company: "GT Bank (Ghana) Limited",
    period: "Mar 2025 – Present",
    location: "Accra, Ghana",
    points: [
      "Developer on the bank's core banking platform, Finacle, integrating APIs across multiple banking systems."
    ]
  },
  {
    role: "Software Developer",
    company: "Tap and Hop Limited (Layercake Cloud, Australia)",
    period: "Sep 2024 – Mar 2025",
    location: "Kumasi, Ghana",
    points: [
      "Built backend and frontend services with .NET MVC for a streaming platform."
    ]
  },
  {
    role: "Software Developer",
    company: "Databank Group Limited",
    period: "Jan 2024 – Jul 2024",
    location: "Accra, Ghana",
    points: [
      "Designed and developed in-house web and desktop applications.",
      "Managed EV SSL websites, USSD and SMS applications and client services.",
      "Applied patches across development, production and disaster-recovery environments."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Phlo Systems Limited",
    period: "Mar 2022 – Dec 2023",
    location: "London, United Kingdom",
    points: [
      "Customized the Acumatica ERP system for Ghanaian clients.",
      "Full-stack developer on the Tradephlo project.",
      "Backend developer on the RJ O'Brien Hrvyst project."
    ]
  },
  {
    role: "Software & DevOps Engineer",
    company: "Adaptive Computer Solutions Limited",
    period: "Sep 2020 – Mar 2022",
    location: "Accra, Ghana",
    points: [
      "Engineering trainee with the MTN Ghana developers team and MTN Fibre Broadband team.",
      "Deployed and monitored Kubernetes clusters; ran daily server health checks.",
      "Built web & USSD applications and APIs for third-party integration.",
      "Supported MTN Ghana, Liberia and Afghanistan operations."
    ]
  }
];
const projects = [
  {
    title: "AI Knowledge Assistant",
    category: "AI Engineering",
    description: "A retrieval-augmented (RAG) assistant built with Python and FastAPI — document ingestion, vector search and LLM-powered answers over private knowledge bases.",
    tags: ["Python", "FastAPI", "RAG", "LLMs"]
  },
  {
    title: "Tradephlo Platform",
    category: "Full-Stack",
    description: "Full-stack trade and logistics platform delivered at Phlo Systems, spanning backend services and a modern web interface.",
    tags: [".NET", "ReactJS", "PostgreSQL"]
  },
  {
    title: "Acumatica ERP Customization",
    category: "Enterprise",
    description: "Tailored the Acumatica ERP system to fit the operational needs of Ghanaian clients with custom modules and integrations.",
    tags: ["Acumatica", "C#", "REST API"]
  },
  {
    title: "MTN Fibre Broadband Tools",
    category: "DevOps",
    description: "Web and USSD applications plus Kubernetes-based deployments supporting MTN broadband operations across regions.",
    tags: ["Kubernetes", "Docker", "USSD"]
  },
  {
    title: "Adaptive HRIS",
    category: "Web App",
    description: "Human resource information system and company landing pages built end-to-end at Adaptive Computer Solutions.",
    tags: [".NET", "MS SQL", "Bootstrap"]
  }
];
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuSubTrigger = React.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ jsxs(
  DropdownMenuPrimitive.SubTrigger,
  {
    ref,
    className: cn(
      "flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx(ChevronRight, { className: "ml-auto" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
const DropdownMenuSubContent = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.SubContent,
  {
    ref,
    className: cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
const DropdownMenuContent = React.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
const DropdownMenuItem = React.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Item,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
const DropdownMenuCheckboxItem = React.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ jsxs(
  DropdownMenuPrimitive.CheckboxItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    checked,
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
const DropdownMenuRadioItem = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(
  DropdownMenuPrimitive.RadioItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Circle, { className: "h-2 w-2 fill-current" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
const DropdownMenuLabel = React.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
    ...props
  }
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
const DropdownMenuSeparator = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "dracula", label: "Dracula", icon: Wand2 }
];
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const Current = options.find((o) => o.value === theme)?.icon ?? Moon;
  return /* @__PURE__ */ jsxs(DropdownMenu, { children: [
    /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(
      "button",
      {
        "aria-label": "Switch theme",
        className: "flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:text-primary",
        children: /* @__PURE__ */ jsx(Current, { size: 17 })
      }
    ) }),
    /* @__PURE__ */ jsx(DropdownMenuContent, { align: "end", className: "min-w-40", children: options.map((o) => /* @__PURE__ */ jsxs(
      DropdownMenuItem,
      {
        onClick: () => setTheme(o.value),
        className: "cursor-pointer gap-2",
        children: [
          /* @__PURE__ */ jsx(o.icon, { size: 16 }),
          /* @__PURE__ */ jsx("span", { className: "flex-1", children: o.label }),
          theme === o.value && /* @__PURE__ */ jsx(Check, { size: 15, className: "text-primary" })
        ]
      },
      o.value
    )) })
  ] });
}
const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxs(
    "header",
    {
      className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border bg-background/80 backdrop-blur-xl" : "border-b border-transparent"}`,
      children: [
        /* @__PURE__ */ jsxs("nav", { className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-4", children: [
          /* @__PURE__ */ jsxs("a", { href: "#home", className: "font-display text-lg font-bold tracking-tight", children: [
            "IDK",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: "." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "hidden items-center gap-8 md:flex", children: [
            links.map((l) => /* @__PURE__ */ jsx(
              "a",
              {
                href: l.href,
                className: "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                children: l.label
              },
              l.href
            )),
            /* @__PURE__ */ jsx(ThemeToggle, {}),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: profile.github,
                target: "_blank",
                rel: "noreferrer",
                className: "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90",
                children: "GitHub"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 md:hidden", children: [
            /* @__PURE__ */ jsx(ThemeToggle, {}),
            /* @__PURE__ */ jsx(
              "button",
              {
                className: "text-foreground",
                onClick: () => setOpen((v) => !v),
                "aria-label": "Toggle menu",
                children: open ? /* @__PURE__ */ jsx(X, { size: 22 }) : /* @__PURE__ */ jsx(Menu, { size: 22 })
              }
            )
          ] })
        ] }),
        open && /* @__PURE__ */ jsx("div", { className: "border-t border-border bg-background/95 backdrop-blur-xl md:hidden", children: /* @__PURE__ */ jsx("div", { className: "flex flex-col px-6 py-4", children: links.map((l) => /* @__PURE__ */ jsx(
          "a",
          {
            href: l.href,
            onClick: () => setOpen(false),
            className: "py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
            children: l.label
          },
          l.href
        )) }) })
      ]
    }
  );
}
const heroBg = "/divinus-portfolio/assets/hero-bg-WMdRh9J_.jpg";
function Hero() {
  return /* @__PURE__ */ jsxs("section", { id: "home", className: "relative flex min-h-screen items-center overflow-hidden", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: heroBg,
        alt: "",
        "aria-hidden": true,
        width: 1920,
        height: 1280,
        className: "absolute inset-0 h-full w-full object-cover"
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid opacity-20", "aria-hidden": true }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0",
        "aria-hidden": true,
        style: { background: "var(--hero-overlay)" }
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16", children: [
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: "easeOut" },
          className: "max-w-3xl",
          children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-hero-border bg-hero-card px-4 py-1.5 text-xs font-medium text-hero-muted backdrop-blur", children: [
              /* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-primary" }),
              "Available for new opportunities"
            ] }),
            /* @__PURE__ */ jsxs("h1", { className: "mt-6 font-display text-5xl font-bold leading-[1.05] text-hero-foreground sm:text-6xl md:text-7xl", children: [
              profile.name.split(" ").slice(0, 2).join(" "),
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-gradient", children: profile.name.split(" ").slice(2).join(" ") })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-4 font-mono text-base text-primary sm:text-lg", children: profile.title }),
            /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-2xl text-base leading-relaxed text-hero-muted sm:text-lg", children: profile.tagline }),
            /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-4", children: [
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: "#work",
                  className: "rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5",
                  children: "View my work"
                }
              ),
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: "#contact",
                  className: "rounded-md border border-hero-border bg-hero-card px-6 py-3 text-sm font-semibold text-hero-foreground backdrop-blur transition-opacity hover:opacity-90",
                  children: "Get in touch"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-hero-muted", children: [
              /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(MapPin, { size: 16, className: "text-primary" }),
                " ",
                profile.location
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsx("a", { href: profile.github, target: "_blank", rel: "noreferrer", "aria-label": "GitHub", className: "transition-colors hover:text-primary", children: /* @__PURE__ */ jsx(Github, { size: 18 }) }),
                /* @__PURE__ */ jsx("a", { href: profile.linkedin, target: "_blank", rel: "noreferrer", "aria-label": "LinkedIn", className: "transition-colors hover:text-primary", children: /* @__PURE__ */ jsx(Linkedin, { size: 18 }) }),
                /* @__PURE__ */ jsx("a", { href: `mailto:${profile.email}`, "aria-label": "Email", className: "transition-colors hover:text-primary", children: /* @__PURE__ */ jsx(Mail, { size: 18 }) })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.25, ease: "easeOut" },
          className: "mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hero-border bg-hero-border sm:grid-cols-4",
          children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "bg-hero-card p-5 backdrop-blur", children: [
            /* @__PURE__ */ jsx("div", { className: "font-display text-3xl font-bold text-primary", children: s.value }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xs text-hero-muted", children: s.label })
          ] }, s.label))
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "#about",
        className: "absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-hero-muted",
        "aria-label": "Scroll down",
        children: /* @__PURE__ */ jsx(ArrowDown, { className: "animate-bounce", size: 22 })
      }
    )
  ] });
}
const highlights = [
  {
    icon: Sparkles,
    title: "AI Engineering",
    text: "Building AI-powered services with Python & FastAPI — LLM integrations, RAG pipelines and vector search."
  },
  {
    icon: Server,
    title: "DevOps & Cloud",
    text: "Kubernetes, Docker, Terraform and CI/CD pipelines across Azure and AWS."
  },
  {
    icon: Code2,
    title: "Full-Stack Builder",
    text: "Backend services in .NET, FastAPI, Node.js and Spring Boot with React on the front."
  },
  {
    icon: GraduationCap,
    title: "BSc Computer Science",
    text: "Computer Science & Engineering, University of Mines and Technology (UMaT)."
  }
];
function About() {
  return /* @__PURE__ */ jsx("section", { id: "about", className: "relative border-t border-border py-24", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-6xl px-6", children: /* @__PURE__ */ jsxs("div", { className: "grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-sm text-primary", children: "01 / About" }),
          /* @__PURE__ */ jsxs("h2", { className: "mt-3 font-display text-4xl font-bold sm:text-5xl", children: [
            "Engineering that gets ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "shipped." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-6 leading-relaxed text-muted-foreground", children: "I'm a Computer Scientist and Software Engineer who pairs a methodical, problem-solving mindset with a deep appreciation for collective effort. From core banking integrations to streaming platforms and ERP systems, I've built and supported software across banking, telecom and enterprise." }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 leading-relaxed text-muted-foreground", children: "Lately I've been focused on AI engineering — designing Python and FastAPI services that put large language models, retrieval-augmented generation and vector search to work. Whether I'm orchestrating Kubernetes clusters or shipping an AI product, I care about reliability, clean delivery and real outcomes." })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "grid gap-5 sm:grid-cols-2", children: highlights.map((h, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.08 },
        className: "group rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary/50",
        children: [
          /* @__PURE__ */ jsx(h.icon, { className: "text-primary", size: 26 }),
          /* @__PURE__ */ jsx("h3", { className: "mt-4 font-display text-lg font-semibold", children: h.title }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: h.text })
        ]
      },
      h.title
    )) })
  ] }) }) });
}
function Skills() {
  return /* @__PURE__ */ jsx("section", { id: "skills", className: "relative border-t border-border py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-sm text-primary", children: "02 / Skills" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-4xl font-bold sm:text-5xl", children: "The toolkit I build with" })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: skillGroups.map((group, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.06 },
        className: "rounded-xl border border-border bg-card p-6",
        children: [
          /* @__PURE__ */ jsx("h3", { className: "font-display text-lg font-semibold text-primary", children: group.title }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: group.items.map((item) => /* @__PURE__ */ jsx(
            "span",
            {
              className: "rounded-md border border-border bg-secondary px-3 py-1.5 text-sm text-secondary-foreground transition-colors hover:border-primary/50 hover:text-primary",
              children: item
            },
            item
          )) })
        ]
      },
      group.title
    )) })
  ] }) });
}
function Experience() {
  return /* @__PURE__ */ jsx("section", { id: "experience", className: "relative border-t border-border py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-sm text-primary", children: "03 / Experience" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-4xl font-bold sm:text-5xl", children: "Where I've made an impact" })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "relative mt-12 border-l border-border pl-6 sm:pl-10", children: experience.map((job, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.05 },
        className: "relative pb-12 last:pb-0",
        children: [
          /* @__PURE__ */ jsx("span", { className: "absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background sm:-left-[47px]" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-semibold", children: job.role }),
            /* @__PURE__ */ jsx("span", { className: "font-mono text-xs text-muted-foreground", children: job.period })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 font-medium text-primary", children: job.company }),
          /* @__PURE__ */ jsxs("p", { className: "mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx(MapPin, { size: 14 }),
            " ",
            job.location
          ] }),
          /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-2", children: job.points.map((p) => /* @__PURE__ */ jsxs("li", { className: "flex gap-3 text-sm leading-relaxed text-muted-foreground", children: [
            /* @__PURE__ */ jsx("span", { className: "mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" }),
            p
          ] }, p)) })
        ]
      },
      job.company
    )) })
  ] }) });
}
function Projects() {
  return /* @__PURE__ */ jsx("section", { id: "work", className: "relative border-t border-border py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        className: "flex flex-wrap items-end justify-between gap-4",
        children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-mono text-sm text-primary", children: "04 / Work" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-4xl font-bold sm:text-5xl", children: "Products I've executed" }),
            /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-xl text-muted-foreground", children: "A selection of platforms and systems I've delivered. More projects live on my GitHub." })
          ] }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: profile.github,
              target: "_blank",
              rel: "noreferrer",
              className: "inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary",
              children: [
                /* @__PURE__ */ jsx(Github, { size: 16 }),
                " ",
                profile.githubHandle
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-6 sm:grid-cols-2", children: projects.map((p, i) => /* @__PURE__ */ jsxs(
      motion.article,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.07 },
        className: "group relative overflow-hidden rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-colors hover:border-primary/50",
        children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40",
              style: { background: "var(--gradient-teal)" }
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "relative flex items-start justify-between", children: [
            /* @__PURE__ */ jsx("span", { className: "rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground", children: p.category }),
            /* @__PURE__ */ jsx(
              ArrowUpRight,
              {
                size: 20,
                className: "text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("h3", { className: "relative mt-5 font-display text-xl font-semibold", children: p.title }),
          /* @__PURE__ */ jsx("p", { className: "relative mt-2 text-sm leading-relaxed text-muted-foreground", children: p.description }),
          /* @__PURE__ */ jsx("div", { className: "relative mt-5 flex flex-wrap gap-2", children: p.tags.map((t) => /* @__PURE__ */ jsxs("span", { className: "font-mono text-xs text-primary", children: [
            "#",
            t
          ] }, t)) })
        ]
      },
      p.title
    )) })
  ] }) });
}
function Contact() {
  const items = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Github, label: profile.githubHandle, href: profile.github },
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin }
  ];
  return /* @__PURE__ */ jsxs("section", { id: "contact", className: "relative border-t border-border py-24", children: [
    /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-4xl px-6 text-center", children: /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsx("p", { className: "font-mono text-sm text-primary", children: "05 / Contact" }),
          /* @__PURE__ */ jsxs("h2", { className: "mt-3 font-display text-4xl font-bold sm:text-5xl", children: [
            "Let's build something ",
            /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "reliable." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mx-auto mt-5 max-w-xl text-muted-foreground", children: "Open to engineering roles, contract work and collaboration. Reach out and let's talk about what you're building." }),
          /* @__PURE__ */ jsx("div", { className: "mt-10 grid gap-4 sm:grid-cols-2", children: items.map((it) => /* @__PURE__ */ jsxs(
            "a",
            {
              href: it.href,
              target: it.href.startsWith("http") ? "_blank" : void 0,
              rel: "noreferrer",
              className: "group flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50",
              children: [
                /* @__PURE__ */ jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground", children: /* @__PURE__ */ jsx(it.icon, { size: 20 }) }),
                /* @__PURE__ */ jsx("span", { className: "truncate font-medium", children: it.label })
              ]
            },
            it.label
          )) }),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: `mailto:${profile.email}`,
              className: "mt-10 inline-block rounded-md bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5",
              children: "Send me an email"
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsx("footer", { className: "mx-auto mt-20 max-w-6xl border-t border-border px-6 pt-8", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row", children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " ",
        profile.name,
        ". Built in ",
        profile.location,
        "."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-5", children: [
        /* @__PURE__ */ jsx("a", { href: profile.github, target: "_blank", rel: "noreferrer", "aria-label": "GitHub", className: "hover:text-primary", children: /* @__PURE__ */ jsx(Github, { size: 18 }) }),
        /* @__PURE__ */ jsx("a", { href: profile.linkedin, target: "_blank", rel: "noreferrer", "aria-label": "LinkedIn", className: "hover:text-primary", children: /* @__PURE__ */ jsx(Linkedin, { size: 18 }) }),
        /* @__PURE__ */ jsx("a", { href: `mailto:${profile.email}`, "aria-label": "Email", className: "hover:text-primary", children: /* @__PURE__ */ jsx(Mail, { size: 18 }) })
      ] })
    ] }) })
  ] });
}
function Index() {
  return /* @__PURE__ */ jsxs("main", { className: "bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(About, {}),
    /* @__PURE__ */ jsx(Skills, {}),
    /* @__PURE__ */ jsx(Experience, {}),
    /* @__PURE__ */ jsx(Projects, {}),
    /* @__PURE__ */ jsx(Contact, {})
  ] });
}
export {
  Index as component
};
