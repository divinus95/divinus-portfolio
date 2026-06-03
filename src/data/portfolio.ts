export const profile = {
  name: "Isaac Divinus Kwarteng",
  shortName: "Isaac Divinus",
  title: "Software, DevOps & AI Engineer",
  tagline:
    "Pragmatic, result-oriented Computer Scientist building reliable backend systems, cloud infrastructure, and AI-powered products with Python, FastAPI, .NET and React.",
  location: "Accra, Ghana",
  email: "kwarteng.divinus@gmail.com",
  phone: "+233 24 848 0300",
  github: "https://github.com/divinus95",
  githubHandle: "@divinus95",
  linkedin: "https://www.linkedin.com/in/isaac-divinus-kwarteng",
};

export const stats = [
  { value: "5+", label: "Years building software" },
  { value: "6", label: "Engineering roles" },
  { value: "3", label: "Countries delivered for" },
  { value: "∞", label: "Systems shipped" },
];

export const skillGroups = [
  {
    title: "AI Engineering",
    items: ["Python", "FastAPI", "LLMs", "RAG", "OpenAI API", "LangChain", "Vector DBs", "Prompt Engineering"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Azure", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Helm", "NGINX", "Linux"],
  },
  {
    title: "Languages",
    items: ["Python", "C#", "Java", "JavaScript", "Golang"],
  },
  {
    title: "Backend",
    items: [".NET", "FastAPI", "Node.js", "Spring Boot", ".NET Web API", "REST APIs"],
  },
  {
    title: "Frontend",
    items: ["ReactJS", "Tailwind CSS", "Bootstrap", "CSS", ".NET MVC"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MS SQL Server", "MongoDB"],
  },
  {
    title: "Platforms & Tools",
    items: ["Acumatica ERP", "ASP.NET Zero", "Azure DevOps", "Git", "Postman", "Jenkins"],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "GT Bank (Ghana) Limited",
    period: "Mar 2025 – Present",
    location: "Accra, Ghana",
    points: [
      "Developer on the bank's core banking platform, Finacle, integrating APIs across multiple banking systems.",
    ],
  },
  {
    role: "Software Developer",
    company: "Tap and Hop Limited (Layercake Cloud, Australia)",
    period: "Sep 2024 – Mar 2025",
    location: "Kumasi, Ghana",
    points: [
      "Built backend and frontend services with .NET MVC for a streaming platform.",
    ],
  },
  {
    role: "Software Developer",
    company: "Databank Group Limited",
    period: "Jan 2024 – Jul 2024",
    location: "Accra, Ghana",
    points: [
      "Designed and developed in-house web and desktop applications.",
      "Managed EV SSL websites, USSD and SMS applications and client services.",
      "Applied patches across development, production and disaster-recovery environments.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Phlo Systems Limited",
    period: "Mar 2022 – Dec 2023",
    location: "London, United Kingdom",
    points: [
      "Customized the Acumatica ERP system for Ghanaian clients.",
      "Full-stack developer on the Tradephlo project.",
      "Backend developer on the RJ O'Brien Hrvyst project.",
    ],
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
      "Supported MTN Ghana, Liberia and Afghanistan operations.",
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "AI Knowledge Assistant",
    category: "AI Engineering",
    description:
      "A retrieval-augmented (RAG) assistant built with Python and FastAPI — document ingestion, vector search and LLM-powered answers over private knowledge bases.",
    tags: ["Python", "FastAPI", "RAG", "LLMs"],
  },
  {
    title: "Tradephlo Platform",
    category: "Full-Stack",
    description:
      "Full-stack trade and logistics platform delivered at Phlo Systems, spanning backend services and a modern web interface.",
    tags: [".NET", "ReactJS", "PostgreSQL"],
  },
  {
    title: "Acumatica ERP Customization",
    category: "Enterprise",
    description:
      "Tailored the Acumatica ERP system to fit the operational needs of Ghanaian clients with custom modules and integrations.",
    tags: ["Acumatica", "C#", "REST API"],
  },
  {
    title: "MTN Fibre Broadband Tools",
    category: "DevOps",
    description:
      "Web and USSD applications plus Kubernetes-based deployments supporting MTN broadband operations across regions.",
    tags: ["Kubernetes", "Docker", "USSD"],
  },
  {
    title: "Adaptive HRIS",
    category: "Web App",
    description:
      "Human resource information system and company landing pages built end-to-end at Adaptive Computer Solutions.",
    tags: [".NET", "MS SQL", "Bootstrap"],
  },
];
