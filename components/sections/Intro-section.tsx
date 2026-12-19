import HeadingBadge from "@/components/heading-badge";
import { ArrowUpRight, Hand } from "lucide-react";


export function IntroSection() {
  return (
    <section
      id="intro"
      className="w-full flex flex-col items-start justify-center"
    >
      <div className="space-y-6 ">
        <HeadingBadge
          title="Introduction"
          icon={<Hand size={14} color="#06B6D4" />}
        />

        <article className="space-y-5 sm:space-y-6">
          <h1 className="text-5xl font-bold tracking-tight leading-tight">
            <span className="text-[#08090a] dark:text-slate-200">
              Hi, I&apos;m Tushar
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-normal text-[#737373] dark:text-[#A1A1AA] max-w-2xl">
            I&apos;m an AI Engineer at TransOrg Analytics. I build{" "}
            <span className="text-[#08090a] dark:text-slate-100 font-semibold">
              LLM agents, voice AI and the evals
            </span>{" "}
            that keep them honest.
          </p>

        </article>
        <div className="mt-4">
          <a
            href="https://github.com/Tushar-exists"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md shadow transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            See my work on GitHub
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
