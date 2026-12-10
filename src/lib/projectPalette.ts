export interface ProjectPalette {
  background: string;
  primary: string;
  secondary: string;
  highlight: string;
  ink: string;
}

const PALETTES: Record<string, ProjectPalette> = {
  signit: { background: "#30145f", primary: "#c78bff", secondary: "#ff6ca8", highlight: "#ffd875", ink: "#fff4fb" },
  echolens: { background: "#075d78", primary: "#5fe9f3", secondary: "#b8fb73", highlight: "#8fa6ff", ink: "#efffff" },
  "project-phoenix-vision": { background: "#762044", primary: "#ff7651", secondary: "#ffc758", highlight: "#ff68b1", ink: "#fff7e8" },
  "eventhorizon-track8": { background: "#232579", primary: "#9b93ff", secondary: "#dcfa68", highlight: "#ff8bdf", ink: "#f6f7ff" },
  "tap-am": { background: "#126544", primary: "#6bec9f", secondary: "#e8fa6f", highlight: "#57d9db", ink: "#f4fff1" },
  "spokelizard-tap": { background: "#095d63", primary: "#4fe0c6", secondary: "#ffac62", highlight: "#f5f082", ink: "#effffb" },
  "tutorial-social-media-yt": { background: "#63227c", primary: "#ff6194", secondary: "#ffce68", highlight: "#b5a0ff", ink: "#fff5fb" },
};

export function getProjectPalette(slug: string): ProjectPalette {
  return PALETTES[slug] ?? PALETTES.signit;
}
