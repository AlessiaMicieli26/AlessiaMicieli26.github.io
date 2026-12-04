"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoveHorizontal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  azimuthToNavSection,
  NAV_SECTIONS,
  SCULPTURE_PRESETS,
} from "@/lib/sculptureConfig";
import { usePortfolioStore } from "@/store/portfolioStore";

const RING_LABELS = [
  { ring: 0, label: "RING 01 · ABOUT", href: "/about" },
  { ring: 1, label: "RING 02 · RESEARCH", href: "/research" },
  { ring: 2, label: "RING 03 · PUBLICATIONS", href: "/publications" },
  { ring: 3, label: "RING 04 · PROJECTS", href: "/projects" },
];

export default function HomePage() {
  const router = useRouter();
  const azimuthDeg = usePortfolioStore((s) => s.azimuthDeg);
  const previewSection = usePortfolioStore((s) => s.previewSection);
  const hoveredRing = usePortfolioStore((s) => s.hoveredRing);
  const isDragging = usePortfolioStore((s) => s.isDragging);
  const setPreviewSection = usePortfolioStore((s) => s.setPreviewSection);
  const requestAzimuth = usePortfolioStore((s) => s.requestAzimuth);

  // Determine the currently aligned perspective (either hovered/selected or compass-aligned)
  const alignedMeta = previewSection
    ? NAV_SECTIONS.find((s) => s.id === previewSection) ?? NAV_SECTIONS[0]
    : azimuthToNavSection(azimuthDeg);

  const visualPreset = SCULPTURE_PRESETS[alignedMeta.id];
  const hoveredRingInfo =
    hoveredRing !== null
      ? RING_LABELS.find((r) => r.ring === hoveredRing)
      : null;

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
            <Link href="/research" className="rounded-full bg-emberAccent px-5 py-3 text-sm font-medium text-obsidian transition-transform hover:-translate-y-0.5">Explore research</Link>
            <Link href="/about" className="rounded-full border border-alabaster/30 bg-obsidian/50 px-5 py-3 text-sm font-medium text-alabaster transition-colors hover:border-alabaster">About me</Link>
          </div>
        </div>

        {/* Right Technical Readout — subtle sculpture telemetry & active configuration */}
        <div className="mt-6 hidden flex-col items-end text-right md:flex md:pt-8">
          <p className="mono-label text-slateMuted">OPTICAL INSTRUMENT · 04 RINGS</p>
          <p className="mt-2 font-mono text-xs tracking-[0.08em] text-alabaster/95">
            {visualPreset.geometryName}
          </p>
          <p className="mt-0.5 font-mono text-[11px] tracking-[0.06em] text-slateMuted">
            {visualPreset.materialName}
          </p>

          <div className="mt-5 flex items-center gap-3 border-t border-alabaster/10 pt-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted">
              AZIMUTH
            </span>
            <span className="font-mono text-xs tabular-nums text-alabaster">
              {formattedAzimuth}°
            </span>
          </div>

          <div className="mt-3 min-h-[22px]">
            {hoveredRingInfo ? (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emberAccent">
                <span className="h-1.5 w-1.5 rounded-full bg-emberAccent" />
                {hoveredRingInfo.label} · CLICK TO ENTER
              </span>
            ) : isDragging ? (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emberAccent">
                ALIGNED · {alignedMeta.index} {alignedMeta.label}
              </span>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted/80">
                HOVER RING OR DRAG TO TRANSFORM
              </span>
            )}
          </div>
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
  );
}
