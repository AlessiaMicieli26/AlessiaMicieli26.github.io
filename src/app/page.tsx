"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoveHorizontal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/editorial/ProjectCard";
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
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between px-5 pb-7 pt-28 md:px-10 md:pb-10 md:pt-32">
      {/* Top / Mid editorial identity block — restrained, generous negative space */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-10 md:flex-row md:items-start">
        {/* Left Identity Column */}
        <div className="pointer-events-auto max-w-[35rem] rounded-2xl border border-alabaster/10 bg-obsidian/80 p-5 backdrop-blur-lg md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pt-8 md:backdrop-blur-none">
          <p className="mono-label mb-7 flex items-center gap-3 text-emberAccent">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emberAccent" />
            <span>Computer vision / Multimodal AI</span>
          </p>

          <h1 className="font-display text-[clamp(3.35rem,7.2vw,7.2rem)] font-medium leading-[0.91] tracking-[-0.075em] text-alabaster">
            {PROFILE.name}
          </h1>

          <p className="mt-8 max-w-[31rem] font-display text-xl font-light leading-[1.3] tracking-[-0.025em] text-alabaster md:text-[1.65rem]">
            {PROFILE.statement}
          </p>

          <p className="mt-4 max-w-[27rem] text-base leading-relaxed text-slateMuted">
            {PROFILE.supportingStatement}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#selected-work" className="rounded-full bg-emberAccent px-5 py-3 text-sm font-medium text-obsidian transition-transform hover:-translate-y-0.5">Explore projects</Link>
            <Link href="/research" className="rounded-full border border-alabaster/30 bg-obsidian/50 px-5 py-3 text-sm font-medium text-alabaster transition-colors hover:border-alabaster">Read the research</Link>
          </div>
        </div>

        <div className="min-h-[180px] md:hidden" aria-hidden="true" />

        {/* Quiet state caption keeps the sculpture as the visual focus. */}
        <div className="hidden items-end gap-3 text-right md:flex md:flex-col md:pt-8">
          <span className="mono-label text-slateMuted">Interactive sculpture</span>
          <span className="font-display text-lg text-alabaster">{alignedMeta.label}</span>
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
            <span className="mono-label text-alabaster/75">
              Rotate to explore
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted sm:inline">
              — Drag sculpture, click a ring, or select a perspective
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
                className={`group relative flex min-h-[108px] flex-col justify-between border-b border-r border-alabaster/10 px-4 py-4 transition-colors last:border-r-0 lg:border-b-0 ${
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
                    className={`font-mono text-[10px] tracking-[0.14em] ${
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
                    className={`block font-display text-lg tracking-tight transition-colors ${
                      isAligned
                        ? "text-alabaster"
                        : "text-alabaster/75 group-hover:text-alabaster"
                    }`}
                  >
                    {sec.label}
                  </span>
                  <span className="mt-0.5 block truncate font-mono text-[10px] text-slateMuted">
                    {sec.geometryLabel}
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
            <h2 id="selected-work-title" className="max-w-[13ch] font-display text-[clamp(2.8rem,5vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.06em] text-alabaster">Selected work.</h2>
            <p className="mt-5 max-w-[42rem] text-base leading-relaxed text-alabaster/70 md:text-lg">Three projects spanning inclusive communication, wearable assistance, and visual restoration.</p>
          </div>
          <Link href="/projects" className="rounded-full border border-alabaster/30 px-5 py-3 text-sm text-alabaster transition-colors hover:border-emberAccent hover:text-emberAccent">View all projects</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
        <div className="mt-20 flex flex-col gap-6 border-t border-alabaster/15 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mono-label text-emberAccent">The next perspective</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl leading-tight tracking-[-0.04em] text-alabaster md:text-5xl">Curious about the work behind the images?</h2>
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
