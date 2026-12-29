import type { TextStyle } from "react-native";

// Token mengikuti "Absolute Cinema Design System" (dark-only).
export const COLORS = {
  bg: "#101014",
  surface: "#1b1b25",
  border: "#292934",
  muted: "#9b9ba8",
  text: "#ffffff",
  textSoft: "#c4c4d0", // sinopsis
  gold: "#facc15", // rating biasa
  green: "#22c55e", // rating > 8
  brand: "#E50914", // merah khas Absolute Cinema: aksen utama (ikon aktif, tautan, tombol utama akun)
  red: "#f87171", // aksi hapus / error
  redBg: "#2a1a1f",
  overlay: "rgba(0,0,0,0.65)",
  badge: "rgba(0,0,0,0.75)",

  // Varian abu-abu yang dipakai di Favorit & Langganan (nilai asli dipertahankan)
  surfaceAlt: "#1a1a23",
  borderAlt: "#292934",
  chipAlt: "#292936",
  mutedAlt: "#a1a1aa",
  buttonAlt: "#2b2b38",
  errorSoft: "#fca5a5",
  successSoft: "#86efac",
} as const;

export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 } as const;

// Skala radius desain: sm 8, base 10 (input), md 12 (kartu/tombol kecil),
// lg 14 (tombol utama), xl 16 (panel/hero), chip 20, nav 32.
export const RADIUS = {
  sm: 8,
  base: 10,
  md: 12,
  lg: 14,
  xl: 16,
  chip: 20,
  nav: 32,
  pill: 999,
} as const;

// Jarak bawah konten supaya tidak tertutup navbar melayang
export const NAV_CLEARANCE = 120;

// Ukuran minimum area sentuh yang nyaman (Android 48dp, iOS 44pt)
export const TOUCH = 44;

// Tipografi (font sistem: San Francisco di iOS, Roboto di Android)
export const TYPE = {
  headlineDetail: { fontSize: 28, lineHeight: 34, fontWeight: "800", letterSpacing: -0.3 },
  headlineLg: { fontSize: 26, lineHeight: 32, fontWeight: "700", letterSpacing: -0.2 },
  headlineMd: { fontSize: 24, lineHeight: 30, fontWeight: "800", letterSpacing: -0.2 },
  titleLg: { fontSize: 18, lineHeight: 24, fontWeight: "700", letterSpacing: 0 },
  titleMd: { fontSize: 17, lineHeight: 22, fontWeight: "700", letterSpacing: 0 },
  bodyMd: { fontSize: 15, lineHeight: 24, fontWeight: "400", letterSpacing: 0 },
  labelLg: { fontSize: 15, lineHeight: 20, fontWeight: "700", letterSpacing: 0 },
  labelMd: { fontSize: 14, lineHeight: 18, fontWeight: "700", letterSpacing: 0 },
  bodySm: { fontSize: 13, lineHeight: 18, fontWeight: "400", letterSpacing: 0 },
  labelSm: { fontSize: 12, lineHeight: 16, fontWeight: "600", letterSpacing: 0.6 },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "500", letterSpacing: 0 },
  navLabel: { fontSize: 11, lineHeight: 14, fontWeight: "500", letterSpacing: 0 },
} as const satisfies Record<string, TextStyle>;

// Angka sejajar (rating, tahun, durasi, harga)
export const TABULAR: Pick<TextStyle, "fontVariant"> = { fontVariant: ["tabular-nums"] };

// Warna rating: hijau bila > 8, selain itu kuning (aturan lama, dipusatkan di sini)
export function ratingColor(rating: number): string {
  return rating > 8 ? COLORS.green : COLORS.gold;
}
