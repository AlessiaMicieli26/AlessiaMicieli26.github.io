import React from "react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { getProjectPalette } from "@/lib/projectPalette";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectCard({ project }: { project: Project }) {
  const palette = getProjectPalette(project.slug);
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-alabaster/15 bg-surface transition-colors hover:border-[var(--project-accent)]" style={{ "--project-accent": palette.primary } as React.CSSProperties}>
      <Link href={`/projects/${project.slug}`} className="block h-full focus-visible:outline-emberAccent">
        <ProjectArtwork kind={project.visualPlate.diagramType} title={project.title} slug={project.slug} className="border-b border-alabaster/10" />
        <div className="relative z-10 bg-surface px-6 pb-7 pt-6 md:px-8">
          <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary}, ${palette.highlight})` }} aria-hidden="true" />
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.1em] text-slateMuted">
            <span className="font-mono">{project.domain.split(" · ")[0]}</span>
            <span className="font-mono">{project.year}</span>
          </div>
          <h3 className="font-editorial mt-5 text-[clamp(2.2rem,3vw,3rem)] leading-[1.02] tracking-[-0.035em] text-alabaster transition-colors group-hover:text-[var(--project-accent)]">
            {project.title}
          </h3>
          <p className="mt-3 min-h-[4.5rem] text-base leading-relaxed text-alabaster/75">
            {project.tagline}
          </p>
          <div className="mt-6 flex items-end justify-between gap-3 border-t border-alabaster/10 pt-4">
            <div>
              <span className="block font-mono text-xs uppercase tracking-[0.08em] text-slateMuted">{project.metrics[0]?.label}</span>
              <span className="mt-1 block font-display text-lg text-alabaster">{project.metrics[0]?.value}</span>
            </div>
            <span className="rounded-full border border-alabaster/25 px-4 py-2 text-sm text-alabaster transition-colors group-hover:border-[var(--project-accent)] group-hover:bg-[var(--project-accent)] group-hover:text-obsidian">
              View project
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
