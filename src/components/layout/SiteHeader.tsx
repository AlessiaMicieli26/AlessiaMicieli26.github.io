"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_SECTIONS } from "@/lib/sculptureConfig";
import { usePortfolioStore } from "@/store/portfolioStore";

export function SiteHeader() {
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const setPreviewSection = usePortfolioStore((s) => s.setPreviewSection);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = activeSection === "home";
  const currentMeta = NAV_SECTIONS.find((s) => s.id === activeSection);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-5 md:pt-4">
      <div className="mx-auto flex h-[4.5rem] max-w-[1480px] items-center justify-between rounded-2xl border border-alabaster/15 bg-obsidian/85 px-5 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl md:h-[4.75rem] md:px-7">
        {/* Left: Wordmark & active section index */}
        <div className="flex items-center gap-5">
          <Link
            href="/"
            onClick={() => {
              setPreviewSection(null);
              setMobileMenuOpen(false);
            }}
            className="group flex items-center gap-3 focus-visible:outline-emberAccent"
            aria-label="Alessia Micieli — Return to homepage sculpture"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emberAccent shadow-[0_0_18px_rgba(221,122,74,0.55)]" />
            <span className="font-display text-sm font-semibold tracking-[-0.02em] text-alabaster md:text-base">Alessia Micieli<span className="text-emberAccent">.</span></span>
          </Link>

          {currentMeta && <span className="hidden border-l border-alabaster/15 pl-5 font-mono text-xs uppercase tracking-[0.1em] text-slateMuted xl:inline">{currentMeta.label}</span>}
        </div>

        {/* Right: Accessible conventional navigation + dynamic Home button on inner pages */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_SECTIONS.map((item) => {
            const active = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onMouseEnter={() => {
                  if (isHome) setPreviewSection(item.id);
                }}
                onMouseLeave={() => {
                  if (isHome) setPreviewSection(null);
                }}
                className={`rounded-full px-3 py-2 font-sans text-sm transition-colors duration-200 ${
                  active
                    ? "bg-alabaster/10 text-alabaster"
                    : "text-slateMuted hover:bg-alabaster/[0.06] hover:text-alabaster"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="mx-2 h-5 w-px bg-alabaster/15" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            className="rounded-full px-2 py-2 font-mono text-xs uppercase tracking-[0.06em] text-slateMuted transition-colors hover:text-alabaster"
            title="Toggle reduced motion"
            aria-pressed={reducedMotion}
          >
            {reducedMotion ? "MOTION: REDUCED" : "MOTION: LIVE"}
          </button>
        </nav>

        {/* Mobile bar: dynamic Home button + menu trigger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateMuted"
            aria-pressed={reducedMotion}
          >
            {reducedMotion ? "STILL" : "LIVE"}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-alabaster/20 text-alabaster transition-colors hover:border-emberAccent"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile full-width navigation drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-[1480px] rounded-2xl border border-alabaster/15 bg-obsidian/95 px-5 py-5 shadow-2xl backdrop-blur-2xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between border-b border-alabaster/10 py-3.5 font-mono text-xs uppercase tracking-[0.16em] ${
                isHome ? "text-emberAccent" : "text-alabaster/80"
              }`}
            >
              <span>00 / Home — Origin Sculpture</span>
              <span className="text-[10px] text-slateMuted">HOME</span>
            </Link>
            {NAV_SECTIONS.map((item) => {
              const active = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between border-b border-alabaster/10 py-3.5 ${
                    active ? "text-emberAccent" : "text-alabaster"
                  }`}
                >
                  <span className="font-display text-lg tracking-tight">
                    <span className="mr-3 font-mono text-xs text-slateMuted">
                      {item.index}
                    </span>
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slateMuted">
                    {item.geometryLabel}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
