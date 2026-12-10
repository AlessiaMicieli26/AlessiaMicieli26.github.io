"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoveHorizontal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/editorial/ProjectCard";
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";
import { getProjectPalette } from "@/lib/projectPalette";
import {
  azimuthToNavSection,
  NAV_SECTIONS,
} from "@/lib/sculptureConfig";
import { usePortfolioStore } from "@/store/portfolioStore";

const FEATURED_PROJECTS = PROJECTS.filter((project) =>
  ["signit", "echolens", "project-phoenix-vision"].includes(project.slug)
);

export default function HomePage() {
  const router = useRouter();
  const azimuthDeg = usePortfolioStore((s) => s.azimuthDeg);
  const previewSection = usePortfolioStore((s) => s.previewSection);
  const setPreviewSection = usePortfolioStore((s) => s.setPreviewSection);
  const requestAzimuth = usePortfolioStore((s) => s.requestAzimuth);

  // Determine the currently aligned perspective (either hovered/selected or compass-aligned)
  const alignedMeta = previewSection
    ? NAV_SECTIONS.find((s) => s.id === previewSection) ?? NAV_SECTIONS[0]
    : azimuthToNavSection(azimuthDeg);

  // Keyboard navigation on the homepage: Left/Right rotates perspectives, Enter opens aligned section
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const currentIdx = NAV_SECTIONS.findIndex((s) => s.id === alignedMeta.id);
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = NAV_SECTIONS[(currentIdx + 1) % NAV_SECTIONS.length];
        setPreviewSection(next.id);
        requestAzimuth(next.azimuthCenter);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev =
          NAV_SECTIONS[
            (currentIdx - 1 + NAV_SECTIONS.length) % NAV_SECTIONS.length
          ];
        setPreviewSection(prev.id);
        requestAzimuth(prev.azimuthCenter);
      } else if (e.key === "Enter" && previewSection) {
        e.preventDefault();
        router.push(alignedMeta.href);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [alignedMeta, previewSection, requestAzimuth, router, setPreviewSection]);

  const formattedAzimuth = String(Math.round(azimuthDeg)).padStart(3, "0");

  return (
    <>
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-5 pb-7 pt-28 md:px-10 md:pb-10 md:pt-32">
      <div className="text-outline pointer-events-none absolute -right-[4%] top-[24%] hidden select-none font-display text-[clamp(10rem,21vw,24rem)] font-bold leading-none tracking-[-0.1em] lg:block" aria-hidden="true">VISION</div>
      {/* Top / Mid editorial identity block — restrained, generous negative space */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-10 md:flex-row md:items-start">
        {/* Left Identity Column */}
        <div className="pointer-events-auto relative max-w-[37rem] rounded-2xl border border-alabaster/10 bg-obsidian/80 p-5 backdrop-blur-lg md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pt-8 md:backdrop-blur-none">
          <p className="mono-label mb-8 flex items-center gap-3 text-emberAccent">
            <span className="inline-block h-px w-8 bg-emberAccent" />
            <span>Research portfolio · Catania, Italy</span>
          </p>

          <h1 className="font-display text-[clamp(3.4rem,7.4vw,7.7rem)] font-medium leading-[0.84] tracking-[-0.085em] text-alabaster">
            <span className="block">ALESSIA</span>
            <span className="font-editorial mt-1 block text-[1.08em] italic tracking-[-0.06em] text-emberAccent">Micieli<span className="text-alabaster">.</span></span>
          </h1>

          <p className="mt-10 max-w-[32rem] font-display text-[clamp(1.4rem,2.2vw,2.2rem)] font-light leading-[1.2] tracking-[-0.035em] text-alabaster">
            {PROFILE.statement}
          </p>

          <p className="mt-4 max-w-[27rem] text-base leading-relaxed text-slateMuted">
            {PROFILE.supportingStatement}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#selected-work" className="rounded-full bg-emberAccent px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-[#F49A68]">Explore projects</Link>
            <Link href="/research" className="rounded-full border border-alabaster/30 bg-obsidian/50 px-6 py-3.5 text-sm font-medium text-alabaster transition-colors hover:border-alabaster">Read the research</Link>
          </div>
        </div>

        <div className="min-h-[180px] md:hidden" aria-hidden="true" />

        {/* Quiet state caption keeps the sculpture as the visual focus. */}
        <div className="hidden items-end gap-3 text-right md:flex md:flex-col md:pt-8">
          <span className="mono-label text-slateMuted">Current perspective</span>
          <span className="font-editorial text-4xl italic text-alabaster">{alignedMeta.label}</span>
          <span className="font-mono text-xs tabular-nums text-slateMuted">{formattedAzimuth}° / 360°</span>
        </div>
      </div>

      {/* Bottom Interactive Perspective Navigation & Rotational Hint */}
      <div className="pointer-events-auto mx-auto mt-16 w-full max-w-[1440px] md:mt-8">
        {/* Interactive hint & live aligned CTA */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MoveHorizontal
              size={14}
              className="text-emberAccent/90"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-alabaster/85">
              Rotate to explore
            </span>
            <span className="hidden text-xs text-slateMuted sm:inline">
              Drag the sculpture or choose a perspective
            </span>
          </div>

          <Link href={alignedMeta.href} className="rounded-full border border-emberAccent/50 bg-obsidian/75 px-4 py-2 text-sm text-emberAccent transition-colors hover:bg-emberAccent hover:text-obsidian">
            Open {alignedMeta.label}
          </Link>
        </div>

        {/* Hairline 6-perspective azimuth dial synced bidirectionally with the 3D sculpture */}
        <div
          role="region"
          aria-label="Interactive section alignment dial"
          onMouseLeave={() => setPreviewSection(null)}
          className="glass-panel grid grid-cols-2 overflow-hidden rounded-2xl border border-alabaster/15 sm:grid-cols-3 lg:grid-cols-6"
        >
          {NAV_SECTIONS.map((sec) => {
            const isAligned = alignedMeta.id === sec.id;
            return (
              <div
                key={sec.id}
                onMouseEnter={() => {
                  setPreviewSection(sec.id);
                  requestAzimuth(sec.azimuthCenter);
                }}
                className={`group relative flex min-h-[122px] flex-col justify-between border-b border-r border-alabaster/10 px-4 py-4 transition-colors last:border-r-0 lg:border-b-0 ${
                  isAligned
                    ? "bg-emberAccent/[0.09]"
                    : "hover:bg-alabaster/[0.06]"
                }`}
              >
                {/* Top active precision indicator bar */}
                <span
                  className={`absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300 ${
                    isAligned
                      ? "bg-emberAccent opacity-100"
                      : "bg-alabaster/30 opacity-0 group-hover:opacity-60"
                  }`}
                />

                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs tracking-[0.08em] ${
                      isAligned ? "text-emberAccent" : "text-slateMuted"
                    }`}
                  >
                    {sec.index} · {String(sec.azimuthCenter).padStart(3, "0")}°
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-alabaster/25 transition-colors group-hover:bg-emberAccent" aria-hidden="true" />
                </div>

                <Link
                  href={sec.href}
                  className="mt-2 block focus-visible:outline-emberAccent"
                >
                  <span
                    className={`block font-editorial text-2xl italic tracking-tight transition-colors ${
                      isAligned
                        ? "text-alabaster"
                        : "text-alabaster/75 group-hover:text-alabaster"
                    }`}
                  >
                    {sec.label}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-slateMuted">
                    {sec.shortHint}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    <section id="selected-work" aria-labelledby="selected-work-title" className="pointer-events-auto relative z-20 scroll-mt-20 border-t border-alabaster/15 bg-obsidian/95 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <p className="mono-label mb-4 text-emberAccent">Research in practice</p>
            <h2 id="selected-work-title" className="max-w-[16ch] font-display text-[clamp(2.8rem,5vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.06em] text-alabaster">Ideas with <span className="font-editorial italic text-emberAccent">impact.</span></h2>
            <p className="mt-5 max-w-[42rem] text-base leading-relaxed text-alabaster/70 md:text-lg">Selected work across inclusive communication, wearable assistance, and visual restoration.</p>
          </div>
          <Link href="/projects" className="rounded-full border border-alabaster/30 px-5 py-3 text-sm text-alabaster transition-colors hover:border-emberAccent hover:text-emberAccent">View all projects</Link>
        </div>
        <Link href={`/projects/${FEATURED_PROJECTS[0].slug}`} className="group grid overflow-hidden rounded-[1.75rem] border border-alabaster/15 bg-surface transition-colors hover:border-[var(--project-accent)] lg:grid-cols-[1.15fr_0.85fr]" style={{ "--project-accent": getProjectPalette(FEATURED_PROJECTS[0].slug).primary } as React.CSSProperties}>
          <ProjectArtwork kind={FEATURED_PROJECTS[0].visualPlate.diagramType} title={FEATURED_PROJECTS[0].title} slug={FEATURED_PROJECTS[0].slug} className="min-h-[270px] border-b border-alabaster/10 lg:h-full lg:aspect-auto lg:border-b-0 lg:border-r" />
          <div className="flex flex-col justify-between p-6 md:p-9 lg:p-12">
            <div>
              <p className="mono-label text-[var(--project-accent)]">Featured research · Sign language</p>
              <h3 className="font-editorial mt-7 text-[clamp(3.5rem,5vw,6rem)] italic leading-[0.94] tracking-[-0.05em] text-alabaster">{FEATURED_PROJECTS[0].title}</h3>
              <p className="mt-6 max-w-[27rem] text-lg leading-relaxed text-alabaster/75">{FEATURED_PROJECTS[0].tagline}</p>
            </div>
            <div className="mt-10 flex items-end justify-between gap-5 border-t border-alabaster/15 pt-5">
              <div><span className="block font-mono text-xs uppercase tracking-[0.1em] text-slateMuted">{FEATURED_PROJECTS[0].metrics[0].label}</span><span className="mt-1 block font-display text-2xl text-alabaster">{FEATURED_PROJECTS[0].metrics[0].value}</span></div>
              <span className="rounded-full border border-alabaster/25 px-4 py-2 text-sm text-alabaster transition-colors group-hover:border-[var(--project-accent)] group-hover:bg-[var(--project-accent)] group-hover:text-obsidian">View project</span>
            </div>
          </div>
        </Link>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {FEATURED_PROJECTS.slice(1).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
        <div className="mt-20 flex flex-col gap-6 border-t border-alabaster/15 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mono-label text-emberAccent">The next perspective</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl leading-tight tracking-[-0.04em] text-alabaster md:text-5xl">Curious about the <span className="font-editorial italic text-emberAccent">thinking</span> behind the work?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/research" className="rounded-full border border-alabaster/30 px-5 py-3 text-sm text-alabaster transition-colors hover:border-emberAccent hover:text-emberAccent">Research directions</Link>
            <Link href="/contact" className="rounded-full bg-emberAccent px-5 py-3 text-sm font-medium text-obsidian transition-transform hover:-translate-y-0.5">Get in touch</Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
