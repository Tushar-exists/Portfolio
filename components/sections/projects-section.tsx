"use client";

import { ProjectCard } from "@/components/project-card";
import HeadingBadge from "@/components/heading-badge";
import { FolderGit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  Image?: string;
  tags: string[];
  link?: string;
  githubLink?: string;
};

const projects: Project[] = [
  {
    id: "1",
    title: "Daak",
    description:
      "An email sending service with its own delivery engine, written in Rust. One API for receipts, alerts and newsletters, delivered straight to the receiving mail server. Pre-launch.",
    imageUrl: "/daak.png",
    Image: "",
    tags: ["Rust", "PostgreSQL", "React", "TypeScript"],
    link: "",
    githubLink: "https://github.com/Tushar-exists/daak",
  },
  {
    id: "2",
    title: "Kavach",
    description:
      "AI governance for code and production. Scan a GitHub repo against your policy, stop a risky release, and check every live request. Blocks 85% of unseen attacks in English, Hindi and Hinglish.",
    imageUrl: "/kavach.png",
    Image: "",
    tags: ["Python", "FastAPI", "React", "Three.js", "LLM security"],
    link: "https://tushar-exists.github.io/Kavach/",
    githubLink: "https://github.com/Tushar-exists/Kavach",
  },
  {
    id: "3",
    title: "Anuman",
    description:
      "Forecasts Britain's electricity demand every morning, then scores itself against the grid operator. Data checks, drift monitoring and model promotion all run on their own.",
    imageUrl: "/anuman.png",
    Image: "",
    tags: ["Python", "LightGBM", "MLOps", "GitHub Actions"],
    link: "https://tushar-exists.github.io/Anuman/",
    githubLink: "https://github.com/Tushar-exists/Anuman",
  },
  {
    id: "4",
    title: "Praman",
    description:
      "Question answering that highlights its proof, in English and Hindi, or says it can't answer. Combines word search, meaning search and reranking.",
    imageUrl: "/praman.png",
    Image: "",
    tags: ["Python", "RAG", "PyTorch", "React", "Three.js"],
    link: "https://tushar-exists.github.io/Praman/",
    githubLink: "https://github.com/Tushar-exists/Praman",
  },
  {
    id: "5",
    title: "FaffChat",
    description:
      "Real-time chat you can search by meaning. Messages become embeddings in Postgres, so a search finds the right one even when no words match.",
    imageUrl: "/faffchat.png",
    Image: "",
    tags: ["Node.js", "Socket.IO", "pgvector", "Hugging Face"],
    link: "",
    githubLink: "https://github.com/Tushar-exists/FaffChat",
  },
  {
    id: "6",
    title: "Kuber",
    description:
      "A personal finance app that reads your receipts, watches your budget and emails you before you overspend.",
    imageUrl: "/kuber.png",
    Image: "",
    tags: ["Next.js", "Prisma", "Inngest", "Gemini"],
    link: "",
    githubLink: "https://github.com/Tushar-exists/Kuber",
  },
  {
    id: "7",
    title: "Smart Notes",
    description:
      "A note-taking app that cleans up rough writing and suggests a title. Built for an internship assignment at PocketClass.",
    imageUrl: "/POCKET.png",
    Image: "",
    tags: ["Next.js", "Firebase", "Gemini"],
    link: "https://pocketclass-intern-assignment.vercel.app/",
    githubLink: "https://github.com/Tushar-exists/Pocket-Class",
  },
  {
    id: "8",
    title: "NLP Toolkit",
    description:
      "Summarise, translate into 22 languages used in India, and ask questions about a document, on models that run on your own machine.",
    imageUrl: "/next1.png",
    Image: "",
    tags: ["Python", "PyTorch", "Transformers", "Gradio"],
    link: "",
    githubLink: "https://github.com/Tushar-exists/NLP-Toolkit",
  },
];

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const initialProjectsToShow = 3;

  const projectsToShow = showAll
    ? projects
    : projects.slice(0, initialProjectsToShow);
  const canShowMore = projects.length > initialProjectsToShow;

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <section
      id="projects"
      className="w-full pt-10 flex flex-col items-start justify-start gap-y-10"
    >
      <div className="flex flex-col items-start justify-start gap-5">
        <HeadingBadge
          title="Projects"
          icon={<FolderGit2 size={14} color="#A21CAF" />}
        />
        <div className="space-y-2">
          <h3 className="text-3xl font-semibold">
            My <span className="text-[#08090a] dark:text-slate-200">Projects</span>
          </h3>
          <p className="text-[#737373] dark:text-[#A1A1AA] text-sm">
            Explore some of the projects I&apos;ve worked on. These showcase my
            skills and expertise in various domains of software development.
          </p>
        </div>
      </div>

      <div className="w-full space-y-6">
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-1 gap-2 w-full">
          {projectsToShow.map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {canShowMore && (
          <div className="flex justify-start w-full">
            <Button
              variant="ghost"
              onClick={toggleShowAll}
              className="relative overflow-hidden h-10 px-4 py-2 rounded-sm border border-gray-200/80 dark:border-gray-500/10 bg-white/50 dark:bg-[#0a0a0a]/50 text-[#737373] dark:text-[#A1A1AA] hover:text-[#08090a] dark:hover:text-slate-200 hover:border-gray-900/30 dark:hover:border-gray-500/20 transition-all duration-300 ease-in-out group cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                {showAll ? "Show Less" : "Show More"}
              </span>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
