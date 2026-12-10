"use client";

import React from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/editorial/ProjectCard";
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";
import { getProjectPalette } from "@/lib/projectPalette";
import { SectionFrame } from "@/components/editorial/SectionFrame";

export default function ProjectsPage() {
  return (
    <SectionFrame
      sectionId="projects"
      index="04"
      eyebrow="Selected Research & Engineering"
      title="Ideas made visible."
      lead="Research and engineering projects across sign language recognition, assistive mixed reality, video restoration, deep learning, and real-time data systems."
      wide
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b border-alabaster/15 pb-5">
        <div>
          <p className="mono-label text-emberAccent">The portfolio</p>
          <h2 className="font-editorial mt-2 text-4xl italic text-alabaster md:text-5xl">Explore the work</h2>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-slateMuted">{String(PROJECTS.length).padStart(2, "0")} projects</p>
      </div>
      <Link href={`/projects/${PROJECTS[0].slug}`} className="group mb-5 grid overflow-hidden rounded-[1.75rem] border border-alabaster/15 bg-surface transition-colors hover:border-[var(--project-accent)] lg:grid-cols-[1.1fr_0.9fr]" style={{ "--project-accent": getProjectPalette(PROJECTS[0].slug).primary } as React.CSSProperties}>
        <ProjectArtwork kind={PROJECTS[0].visualPlate.diagramType} title={PROJECTS[0].title} slug={PROJECTS[0].slug} className="min-h-[270px] border-b border-alabaster/10 lg:h-full lg:aspect-auto lg:border-b-0 lg:border-r" />
        <div className="flex flex-col justify-between p-6 md:p-9">
          <div>
            <p className="mono-label text-[var(--project-accent)]">01 / Featured project</p>
            <h3 className="font-editorial mt-7 text-[clamp(3.5rem,5vw,5.5rem)] italic leading-[0.94] tracking-[-0.05em] text-alabaster">{PROJECTS[0].title}</h3>
            <p className="mt-5 text-base leading-relaxed text-alabaster/75">{PROJECTS[0].tagline}</p>
          </div>
          <div className="mt-10 flex items-end justify-between gap-4 border-t border-alabaster/15 pt-5">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-slateMuted">{PROJECTS[0].domain.split(" · ")[0]}</span>
            <span className="rounded-full border border-alabaster/25 px-4 py-2 text-sm text-alabaster transition-colors group-hover:border-[var(--project-accent)] group-hover:bg-[var(--project-accent)] group-hover:text-obsidian">View project ↗</span>
          </div>
        </div>
      </Link>
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.slice(1).map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </SectionFrame>
  );
}
