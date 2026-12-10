import React from "react";
import type { ProjectVisualPlate } from "@/data/projects";

type ArtworkKind = ProjectVisualPlate["diagramType"];

export function ProjectArtwork({
  kind,
  title,
  className = "",
}: {
  kind: ArtworkKind;
  title: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Conceptual illustration of ${title}`}
      className={`relative isolate aspect-[16/10] overflow-hidden bg-[#1d1513] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(221,122,74,0.19),transparent_45%)]" />
      <svg
        viewBox="0 0 600 375"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g stroke="#F5EDE6" strokeOpacity="0.08" strokeWidth="1">
          {[75, 150, 225, 300].map((y) => <line key={`h${y}`} x1="0" x2="600" y1={y} y2={y} />)}
          {[100, 200, 300, 400, 500].map((x) => <line key={`v${x}`} x1={x} x2={x} y1="0" y2="375" />)}
        </g>

        {kind === "signit-skeleton" ? (
          <g>
            <rect x="55" y="60" width="490" height="255" rx="8" fill="none" stroke="#F5EDE6" strokeOpacity="0.3" />
            <rect x="75" y="80" width="138" height="215" rx="4" fill="#0D0B0B" stroke="#F5EDE6" strokeOpacity="0.2" />
            <rect x="231" y="80" width="138" height="215" rx="4" fill="#0D0B0B" stroke="#DD7A4A" strokeOpacity="0.55" />
            <rect x="387" y="80" width="138" height="215" rx="4" fill="#0D0B0B" stroke="#F5EDE6" strokeOpacity="0.2" />
            {[0, 1, 2].map((frame) => (
              <g key={frame} transform={`translate(${frame * 156},0)`} fill="none" stroke={frame === 1 ? "#DD7A4A" : "#F5EDE6"} strokeOpacity={frame === 1 ? "0.95" : "0.55"} strokeWidth="2.5" strokeLinecap="round">
                <circle cx="144" cy="132" r="18" />
                <path d="M144 151 L144 210 M144 169 L106 188 L93 161 M144 169 L181 185 L197 149 M144 210 L118 257 M144 210 L171 257" />
                {["93,161", "106,188", "181,185", "197,149"].map((point) => {
                  const [cx, cy] = point.split(",");
                  return <circle key={point} cx={cx} cy={cy} r="4" fill={frame === 1 ? "#DD7A4A" : "#F5EDE6"} />;
                })}
              </g>
            ))}
          </g>
        ) : kind === "echolens-ar" ? (
          <g fill="none">
            <rect x="66" y="51" width="468" height="273" rx="48" stroke="#F5EDE6" strokeOpacity="0.5" strokeWidth="3" />
            <rect x="83" y="68" width="434" height="239" rx="35" stroke="#DD7A4A" strokeOpacity="0.55" />
            <path d="M119 221 Q300 85 481 221 M119 221 Q300 326 481 221" stroke="#F5EDE6" strokeOpacity="0.32" />
            <circle cx="300" cy="187" r="48" stroke="#DD7A4A" strokeWidth="2" />
            <circle cx="300" cy="187" r="5" fill="#DD7A4A" />
            <path d="M300 121 V148 M300 226 V253 M234 187 H261 M339 187 H366" stroke="#DD7A4A" strokeWidth="2" />
            <rect x="376" y="114" width="91" height="64" rx="6" stroke="#F5EDE6" strokeOpacity="0.8" />
            <rect x="137" y="194" width="70" height="54" rx="6" stroke="#F5EDE6" strokeOpacity="0.6" />
            {[0, 1, 2, 3, 4].map((bar) => <line key={bar} x1={380 + bar * 14} x2={380 + bar * 14} y1={264 - (bar % 2) * 12} y2={282 + (bar % 2) * 9} stroke="#DD7A4A" strokeWidth="4" strokeLinecap="round" />)}
          </g>
        ) : kind === "phoenix-restoration" ? (
          <g>
            <rect x="62" y="55" width="476" height="265" rx="6" fill="#0D0B0B" stroke="#F5EDE6" strokeOpacity="0.35" />
            <path d="M300 55 V320" stroke="#DD7A4A" strokeWidth="3" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((line) => <path key={line} d={`M77 ${86 + line * 27} H${line % 3 === 0 ? 228 : 282}`} stroke="#F5EDE6" strokeOpacity={line % 2 ? "0.16" : "0.38"} strokeWidth={line % 3 === 0 ? "8" : "3"} />)}
            <path d="M319 244 C365 164 390 260 433 153 C464 81 496 156 520 109" fill="none" stroke="#DD7A4A" strokeWidth="5" strokeLinecap="round" />
            <path d="M319 265 C365 185 390 281 433 174 C464 102 496 177 520 130" fill="none" stroke="#F5EDE6" strokeOpacity="0.38" strokeWidth="3" />
            <circle cx="433" cy="153" r="8" fill="#DD7A4A" />
          </g>
        ) : kind === "eventhorizon-dl" ? (
          <g fill="none">
            {[112, 224, 336, 448].map((x, column) => (
              <g key={x}>
                {[118, 188, 258].map((y, row) => (
                  <circle key={y} cx={x} cy={y} r={column === 2 && row === 1 ? 17 : 11} fill="#0D0B0B" stroke={column === 2 && row === 1 ? "#DD7A4A" : "#F5EDE6"} strokeOpacity={column === 2 && row === 1 ? "1" : "0.55"} strokeWidth="2" />
                ))}
              </g>
            ))}
            {[118, 188, 258].map((y) => <path key={y} d={`M124 ${y} L212 118 M124 ${y} L212 188 M124 ${y} L212 258 M236 ${y} L324 118 M236 ${y} L324 188 M236 ${y} L324 258 M348 ${y} L436 118 M348 ${y} L436 188 M348 ${y} L436 258`} stroke="#F5EDE6" strokeOpacity="0.16" />)}
            <path d="M90 304 H510" stroke="#DD7A4A" strokeOpacity="0.75" strokeWidth="2" />
          </g>
        ) : kind === "spokelizard-stream" ? (
          <g fill="none">
            {[70, 224, 378].map((x, index) => (
              <g key={x}>
                <rect x={x} y="105" width="130" height="160" rx="8" fill="#0D0B0B" stroke={index === 1 ? "#DD7A4A" : "#F5EDE6"} strokeOpacity={index === 1 ? "0.9" : "0.45"} strokeWidth="2" />
                {[0, 1, 2].map((row) => <line key={row} x1={x + 25} x2={x + 105 - row * 15} y1={145 + row * 39} y2={145 + row * 39} stroke={index === 1 ? "#DD7A4A" : "#F5EDE6"} strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />)}
              </g>
            ))}
            <path d="M200 185 H224 M354 185 H378" stroke="#DD7A4A" strokeWidth="3" strokeDasharray="5 5" />
            <circle cx="212" cy="185" r="6" fill="#DD7A4A" />
            <circle cx="366" cy="185" r="6" fill="#DD7A4A" />
          </g>
        ) : kind === "youtube-api" ? (
          <g fill="none">
            <rect x="72" y="67" width="456" height="241" rx="12" fill="#0D0B0B" stroke="#F5EDE6" strokeOpacity="0.45" strokeWidth="2" />
            <rect x="92" y="87" width="280" height="201" rx="6" stroke="#DD7A4A" strokeOpacity="0.7" />
            <path d="M207 145 L207 230 L273 188 Z" fill="#DD7A4A" stroke="none" />
            {[0, 1, 2, 3].map((row) => <g key={row}><rect x="393" y={100 + row * 44} width="104" height="27" rx="3" stroke="#F5EDE6" strokeOpacity="0.32" /><line x1="405" x2={459 + row * 6} y1={113 + row * 44} y2={113 + row * 44} stroke="#DD7A4A" strokeOpacity="0.75" strokeWidth="3" /></g>)}
          </g>
        ) : (
          <g fill="none">
            {[0, 1, 2, 3].map((ring) => <circle key={ring} cx="300" cy="188" r={38 + ring * 38} stroke={ring === 2 ? "#DD7A4A" : "#F5EDE6"} strokeOpacity={ring === 2 ? "0.9" : "0.28"} strokeWidth="2" />)}
            <path d="M105 266 L226 148 L323 231 L475 103" stroke="#DD7A4A" strokeWidth="2" />
            {[[105,266],[226,148],[323,231],[475,103]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#DD7A4A" />)}
          </g>
        )}
      </svg>
      <span className="absolute bottom-4 left-4 rounded-full border border-alabaster/25 bg-obsidian/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-alabaster/80 backdrop-blur-md">
        Conceptual study
      </span>
    </div>
  );
}
