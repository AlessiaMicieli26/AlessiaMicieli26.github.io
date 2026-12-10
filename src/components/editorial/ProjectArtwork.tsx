import React from "react";
import type { ProjectVisualPlate } from "@/data/projects";
import { getProjectPalette } from "@/lib/projectPalette";

type ArtworkKind = ProjectVisualPlate["diagramType"];

export function ProjectArtwork({
  kind,
  title,
  slug,
  className = "",
}: {
  kind: ArtworkKind;
  title: string;
  slug: string;
  className?: string;
}) {
  const c = getProjectPalette(slug);
  return (
    <div
      role="img"
      aria-label={`Conceptual illustration of ${title}`}
      className={`relative isolate aspect-[16/10] overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${c.background} 2%, ${c.primary} 150%)`,
        "--art-primary": c.primary,
        "--art-secondary": c.secondary,
        "--art-highlight": c.highlight,
        "--art-background": c.background,
        "--art-ink": c.ink,
      } as React.CSSProperties}
    >
      <div className="pointer-events-none absolute -left-[14%] -top-[45%] h-[95%] w-[65%] rounded-full opacity-55 blur-[70px]" style={{ backgroundColor: c.secondary }} />
      <div className="pointer-events-none absolute -bottom-[55%] right-[-8%] h-[110%] w-[72%] rounded-full opacity-55 blur-[85px]" style={{ backgroundColor: c.highlight }} />
      <svg
        viewBox="0 0 600 375"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.045]"
        aria-hidden="true"
      >
        <g stroke={c.ink} strokeOpacity="0.15" strokeWidth="1">
          {[75, 150, 225, 300].map((y) => <line key={`h${y}`} x1="0" x2="600" y1={y} y2={y} />)}
          {[100, 200, 300, 400, 500].map((x) => <line key={`v${x}`} x1={x} x2={x} y1="0" y2="375" />)}
        </g>
        <circle cx="510" cy="70" r="100" fill={c.secondary} fillOpacity="0.24" />
        <circle cx="70" cy="300" r="130" fill={c.highlight} fillOpacity="0.19" />

        {kind === "signit-skeleton" ? (
          <g>
            <rect x="55" y="60" width="490" height="255" rx="8" fill="none" stroke="var(--art-ink)" strokeOpacity="0.3" />
            <rect x="75" y="80" width="138" height="215" rx="4" fill="var(--art-background)" stroke="var(--art-ink)" strokeOpacity="0.2" />
            <rect x="231" y="80" width="138" height="215" rx="4" fill="var(--art-secondary)" fillOpacity="0.35" stroke="var(--art-highlight)" strokeOpacity="0.9" strokeWidth="3" />
            <rect x="387" y="80" width="138" height="215" rx="4" fill="var(--art-background)" stroke="var(--art-ink)" strokeOpacity="0.2" />
            {[0, 1, 2].map((frame) => (
              <g key={frame} transform={`translate(${frame * 156},0)`} fill="none" stroke={frame === 1 ? "var(--art-highlight)" : frame === 2 ? "var(--art-secondary)" : "var(--art-primary)"} strokeOpacity="0.95" strokeWidth="3.5" strokeLinecap="round">
                <circle cx="144" cy="132" r="18" />
                <path d="M144 151 L144 210 M144 169 L106 188 L93 161 M144 169 L181 185 L197 149 M144 210 L118 257 M144 210 L171 257" />
                {["93,161", "106,188", "181,185", "197,149"].map((point) => {
                  const [cx, cy] = point.split(",");
                  return <circle key={point} cx={cx} cy={cy} r="5" fill={frame === 1 ? "var(--art-highlight)" : "var(--art-ink)"} />;
                })}
              </g>
            ))}
          </g>
        ) : kind === "echolens-ar" ? (
          <g fill="none">
            <rect x="66" y="51" width="468" height="273" rx="48" stroke="var(--art-ink)" strokeOpacity="0.5" strokeWidth="3" />
            <rect x="83" y="68" width="434" height="239" rx="35" stroke="var(--art-secondary)" strokeOpacity="0.85" strokeWidth="3" />
            <path d="M119 221 Q300 85 481 221 M119 221 Q300 326 481 221" stroke="var(--art-ink)" strokeOpacity="0.32" />
            <circle cx="300" cy="187" r="48" stroke="var(--art-highlight)" strokeWidth="4" />
            <circle cx="300" cy="187" r="7" fill="var(--art-secondary)" />
            <path d="M300 121 V148 M300 226 V253 M234 187 H261 M339 187 H366" stroke="var(--art-primary)" strokeWidth="2" />
            <rect x="376" y="114" width="91" height="64" rx="6" fill="var(--art-secondary)" fillOpacity="0.7" stroke="var(--art-ink)" strokeOpacity="0.8" />
            <rect x="137" y="194" width="70" height="54" rx="6" fill="var(--art-highlight)" fillOpacity="0.7" stroke="var(--art-ink)" strokeOpacity="0.6" />
            {[0, 1, 2, 3, 4].map((bar) => <line key={bar} x1={380 + bar * 14} x2={380 + bar * 14} y1={264 - (bar % 2) * 12} y2={282 + (bar % 2) * 9} stroke="var(--art-primary)" strokeWidth="4" strokeLinecap="round" />)}
          </g>
        ) : kind === "phoenix-restoration" ? (
          <g>
            <rect x="62" y="55" width="476" height="265" rx="6" fill="var(--art-background)" stroke="var(--art-ink)" strokeOpacity="0.35" />
            <path d="M300 55 V320" stroke="var(--art-secondary)" strokeWidth="4" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => <path key={line} d={`M77 ${86 + line * 27} H${line % 3 === 0 ? 228 : 282}`} stroke="var(--art-ink)" strokeOpacity={line % 2 ? "0.16" : "0.38"} strokeWidth={line % 3 === 0 ? "8" : "3"} />)}
            <path d="M319 244 C365 164 390 260 433 153 C464 81 496 156 520 109" fill="none" stroke="var(--art-secondary)" strokeWidth="7" strokeLinecap="round" />
            <path d="M319 265 C365 185 390 281 433 174 C464 102 496 177 520 130" fill="none" stroke="var(--art-highlight)" strokeOpacity="0.85" strokeWidth="4" />
            <circle cx="433" cy="153" r="10" fill="var(--art-highlight)" />
          </g>
        ) : kind === "eventhorizon-dl" ? (
          <g fill="none">
            {[112, 224, 336, 448].map((x, column) => (
              <g key={x}>
                {[118, 188, 258].map((y, row) => (
                  <circle key={y} cx={x} cy={y} r={column === 2 && row === 1 ? 20 : 13} fill={column === 2 && row === 1 ? "var(--art-secondary)" : "var(--art-background)"} stroke={column === 2 && row === 1 ? "var(--art-ink)" : column % 2 ? "var(--art-highlight)" : "var(--art-primary)"} strokeOpacity="0.95" strokeWidth="3" />
                ))}
              </g>
            ))}
            {[118, 188, 258].map((y) => <path key={y} d={`M124 ${y} L212 118 M124 ${y} L212 188 M124 ${y} L212 258 M236 ${y} L324 118 M236 ${y} L324 188 M236 ${y} L324 258 M348 ${y} L436 118 M348 ${y} L436 188 M348 ${y} L436 258`} stroke="var(--art-ink)" strokeOpacity="0.16" />)}
            <path d="M90 304 H510" stroke="var(--art-secondary)" strokeOpacity="0.9" strokeWidth="4" />
          </g>
        ) : kind === "spokelizard-stream" ? (
          <g fill="none">
            {[70, 224, 378].map((x, index) => (
              <g key={x}>
                <rect x={x} y="105" width="130" height="160" rx="8" fill="var(--art-background)" stroke={index === 1 ? "var(--art-secondary)" : "var(--art-ink)"} strokeOpacity="0.9" strokeWidth="3" />
                {[0, 1, 2].map((row) => <line key={row} x1={x + 25} x2={x + 105 - row * 15} y1={145 + row * 39} y2={145 + row * 39} stroke={row === 1 ? "var(--art-highlight)" : index === 1 ? "var(--art-secondary)" : "var(--art-primary)"} strokeOpacity="0.9" strokeWidth="6" strokeLinecap="round" />)}
              </g>
            ))}
            <path d="M200 185 H224 M354 185 H378" stroke="var(--art-primary)" strokeWidth="3" strokeDasharray="5 5" />
            <circle cx="212" cy="185" r="6" fill="var(--art-primary)" />
            <circle cx="366" cy="185" r="6" fill="var(--art-primary)" />
          </g>
        ) : kind === "youtube-api" ? (
          <g fill="none">
            <rect x="72" y="67" width="456" height="241" rx="12" fill="var(--art-background)" stroke="var(--art-ink)" strokeOpacity="0.45" strokeWidth="2" />
            <rect x="92" y="87" width="280" height="201" rx="6" stroke="var(--art-primary)" strokeOpacity="0.7" />
            <path d="M207 145 L207 230 L273 188 Z" fill="var(--art-secondary)" stroke="var(--art-ink)" strokeWidth="4" strokeLinejoin="round" />
            {[0, 1, 2, 3].map((row) => <g key={row}><rect x="393" y={100 + row * 44} width="104" height="27" rx="3" fill={row % 2 ? "var(--art-highlight)" : "var(--art-primary)"} fillOpacity="0.6" stroke="var(--art-ink)" strokeOpacity="0.6" /><line x1="405" x2={459 + row * 6} y1={113 + row * 44} y2={113 + row * 44} stroke="var(--art-ink)" strokeOpacity="0.85" strokeWidth="3" /></g>)}
          </g>
        ) : (
          <g fill="none">
            {[0, 1, 2, 3].map((ring) => <circle key={ring} cx="300" cy="188" r={38 + ring * 38} stroke={ring === 2 ? "var(--art-primary)" : "var(--art-ink)"} strokeOpacity={ring === 2 ? "0.9" : "0.28"} strokeWidth="2" />)}
            <path d="M105 266 L226 148 L323 231 L475 103" stroke="var(--art-primary)" strokeWidth="2" />
            {[[105,266],[226,148],[323,231],[475,103]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="var(--art-primary)" />)}
          </g>
        )}
      </svg>
      <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-black/35 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white backdrop-blur-md">
        Conceptual study
      </span>
      <span className="absolute right-4 top-4 h-3 w-3 rounded-full border-2 border-white/80" style={{ backgroundColor: c.secondary }} aria-hidden="true" />
    </div>
  );
}
