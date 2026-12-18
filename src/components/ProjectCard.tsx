"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { ProjectItem, t } from "@/data/portfolio";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const { lang } = useLang();

  return (
    <Link
      href={`/projets/${project.slug}`}
      className="yu-card group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#faf9f6]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-[6px] bg-[#09090b]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f59e0b] backdrop-blur-xs">
          {t(project.categoryLabel, lang)}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#09090b] group-hover:text-[#b45309]">
              {project.title}
            </h3>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#52525b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#b45309]" />
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-[#52525b]">
            {t(project.shortDesc, lang)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#e4e4e7] pt-3.5">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-[6px] bg-[#faf9f6] border border-[#e4e4e7] px-2.5 py-0.5 text-[11px] font-medium text-[#18181b]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
