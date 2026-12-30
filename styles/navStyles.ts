import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACE, TYPE } from "./theme";

// Warna navbar: diambil dari tema bawaan app (homeStyles & chip filter genre)
export const NAV = {
  surface: COLORS.surface, // sama dengan header & kartu
  border: COLORS.border,
  muted: COLORS.muted, // teks redup
  active: COLORS.brand, // warna ikon & label tab aktif (merah merek)
};

// External style: dipakai oleh components/BottomNav.tsx
export const navStyles = StyleSheet.create({
  // Pembungkus: melayang di atas konten (absolute) supaya tidak ada pita gelap di belakang bar.
  // Jarak bawah diisi di BottomNav dari safe-area perangkat (gesture bar / home indicator).
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: SPACE.md,
    alignItems: "center",
  },
  // Bar melayang dengan sudut bulat penuh (lebar maks 366, di tengah layar)
  bar: {
    width: "100%",
    maxWidth: 380,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.xs,
    backgroundColor: NAV.surface,
    borderRadius: RADIUS.nav,
    borderWidth: 1,
    borderColor: NAV.border,
    padding: 5,
    elevation: 8,
    shadowColor: "#000000",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  // Satu tab: ikon + label. Tab aktif diberi "pil" latar sehingga terlihat
  // bukan hanya dari warna (membantu pengguna buta warna / layar terang).
  item: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACE.xs,
    paddingVertical: SPACE.sm,
    paddingHorizontal: 3,
    borderRadius: RADIUS.pill,
  },
  itemActive: {
    backgroundColor: NAV.border,
  },
  label: {
    ...TYPE.navLabel,
    color: NAV.muted,
    alignSelf: "stretch",
    textAlign: "center",
  },
  labelActive: {
    color: NAV.active,
    fontWeight: "700",
  },

  // Layar pengganti untuk tab yang belum punya isi
  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  placeholderTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "700",
    marginTop: 16,
  },
  placeholderText: {
    color: COLORS.muted,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 20,
  },
});
