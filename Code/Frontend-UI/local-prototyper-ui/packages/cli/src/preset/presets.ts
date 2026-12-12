export interface Preset {
  name: string;
  displayName: string;
  description: string;
  iconLibrary: string;
  theme: {
    hue: number;
    chroma: number;
    grayChroma: number;
    radius: number;
  };
}

export const PRESETS: Record<string, Preset> = {
  default: {
    name: "default",
    displayName: "Default",
    description: "Lucide icons, neutral palette",
    iconLibrary: "lucide",
    theme: { hue: 264, chroma: 0.24, grayChroma: 0.01, radius: 0.625 },
  },
  warm: {
    name: "warm",
    displayName: "Warm",
    description: "Lucide icons, warm orange tones",
    iconLibrary: "lucide",
    theme: { hue: 30, chroma: 0.18, grayChroma: 0.015, radius: 0.75 },
  },
  mono: {
    name: "mono",
    displayName: "Mono",
    description: "Tabler icons, zinc palette, sharp corners",
    iconLibrary: "tabler",
    theme: { hue: 240, chroma: 0.02, grayChroma: 0.005, radius: 0.375 },
  },
  vibrant: {
    name: "vibrant",
    displayName: "Vibrant",
    description: "Heroicons, colorful palette",
    iconLibrary: "heroicons",
    theme: { hue: 150, chroma: 0.28, grayChroma: 0.02, radius: 0.5 },
  },
  minimal: {
    name: "minimal",
    displayName: "Minimal",
    description: "Phosphor icons, subtle palette",
    iconLibrary: "phosphor",
    theme: { hue: 220, chroma: 0.08, grayChroma: 0.008, radius: 1 },
  },
};

export const PRESET_NAMES = Object.keys(PRESETS);
