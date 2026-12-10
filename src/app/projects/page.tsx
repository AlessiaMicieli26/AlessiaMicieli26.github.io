"use client";

import React from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/editorial/ProjectCard";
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
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-alabaster/15 pb-5">
        <p className="font-display text-xl text-alabaster">Explore the work</p>
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-slateMuted">{PROJECTS.length} projects</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </SectionFrame>
  );
}
