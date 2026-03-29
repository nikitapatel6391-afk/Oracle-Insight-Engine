const palette = {
  deepIndigo: "#0D0B1E",
  midnightBlue: "#12103A",
  darkPurple: "#1A1040",
  cardBg: "#1C1545",
  cardBorder: "#2D2560",
  gold: "#D4A843",
  goldLight: "#F0C76A",
  goldMuted: "#9A7A30",
  white: "#FFFFFF",
  offWhite: "#E8E2F0",
  mutedText: "#9B93B8",
  shadowPurple: "#8B6BE8",
  archetypeTeal: "#4ECDC4",
  transformGold: "#F7B731",
  accentPink: "#E056A0",
  separator: "#2A2250",
  tabBg: "#100E2E",
};

export default {
  light: {
    text: palette.offWhite,
    background: palette.deepIndigo,
    tint: palette.gold,
    tabIconDefault: palette.mutedText,
    tabIconSelected: palette.gold,
  },
  ...palette,
};
