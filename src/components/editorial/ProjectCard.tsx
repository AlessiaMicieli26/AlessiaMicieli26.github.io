import React from "react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-alabaster/15 bg-surface transition-colors hover:border-emberAccent/55">
      <Link href={`/projects/${project.slug}`} className="block h-full focus-visible:outline-emberAccent">
        <ProjectArtwork kind={project.visualPlate.diagramType} title={project.title} className="border-b border-alabaster/10 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
        <div className="relative z-10 bg-surface px-5 pb-6 pt-5 md:px-6">
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.1em] text-slateMuted">
            <span className="font-mono">{project.domain.split(" · ")[0]}</span>
            <span className="font-mono">{project.year}</span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(1.7rem,2.4vw,2.25rem)] font-medium leading-tight tracking-[-0.04em] text-alabaster transition-colors group-hover:text-emberAccent">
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
            <span className="rounded-full border border-alabaster/25 px-4 py-2 text-sm text-alabaster transition-colors group-hover:border-emberAccent group-hover:bg-emberAccent group-hover:text-obsidian">
              View project
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
