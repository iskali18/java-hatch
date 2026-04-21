export const LADDER = {
  seeker: {
    label: "Seeker",
    order: 1,
    emoji: "🌱",
    description: "Approachable, easy-to-order drinks that build confidence at cafés",
    color: {
      DEFAULT: "#10B981",
      light: "#D1FAE5",
      dark: "#059669",
    }
  },
  navigator: {
    label: "Navigator",
    order: 2,
    emoji: "🧭",
    description: "Balanced drinks that highlight espresso ratio, preparation, and texture",
    color: {
      DEFAULT: "#D97706",
      light: "#FEF3C7",
      dark: "#D97706",
    }
  },
  adventurer: {
    label: "Adventurer",
    order: 3,
    emoji: "🚀",
    description: "Bold or distinctive drinks that showcase brewing methods and stronger coffee intensity",
    color: {
      DEFAULT: "#7C3AED",
      light: "#EDE9FE",
      dark: "#6D28D9",
    }
  },
} as const;

export type LadderLevel = keyof typeof LADDER;

export const LADDER_LEVELS = Object.keys(LADDER) as LadderLevel[];

export function getLadderLevel(level: string): typeof LADDER[LadderLevel] | undefined {
  return LADDER[level as LadderLevel];
}

export function getLadderLevelsSorted() {
  return LADDER_LEVELS.sort((a, b) => LADDER[a].order - LADDER[b].order);
}
