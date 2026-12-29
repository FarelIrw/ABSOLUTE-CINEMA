import { StyleSheet } from "react-native";
import { COLORS, NAV_CLEARANCE, RADIUS, SPACE, TABULAR, TYPE } from "./theme";

export const exploreStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  // (header lama dipindah ke components/ScreenHeader.tsx; key tetap ada untuk kompatibilitas)
  header: {
    paddingTop: 56,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: COLORS.text,
  },

  // Chip filter genre
  chipsWrap: {
    paddingTop: SPACE.lg,
    paddingBottom: SPACE.xs,
  },
  chipsContent: {
    paddingHorizontal: SPACE.lg,
    gap: SPACE.sm,
  },
  chip: {
    minHeight: 40,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.sm,
    borderRadius: RADIUS.chip,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.text,
    borderWidth: 0,
  },
  chipText: {
    ...TYPE.labelMd,
    color: COLORS.text,
  },
  chipTextActive: {
    color: COLORS.bg,
  },

  // Daftar hasil
  listContent: {
    paddingTop: SPACE.md,
    paddingBottom: NAV_CLEARANCE,
  },
  listSeparator: {
    height: SPACE.md,
  },
  resultCount: {
    color: COLORS.muted,
    fontSize: 13,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 2,
  },

  // Kartu horizontal: poster di kiri, teks di kanan
  card: {
    flexDirection: "row",
    gap: SPACE.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACE.sm,
    marginHorizontal: SPACE.lg,
  },
  posterWrapper: {
    width: 76,
    height: 114,
    borderRadius: RADIUS.sm,
    overflow: "hidden",
    backgroundColor: COLORS.border,
  },
  // Poster TMDB (rasio 2:3, jadi 100x150 pas tanpa terpotong)
  poster: {
    width: 76,
    height: 114,
    borderRadius: RADIUS.sm,
  },
  // Badge rating di pojok kiri bawah poster supaya tidak menutup gambar utama
  ratingBadge: {
    position: "absolute",
    left: SPACE.xs,
    bottom: SPACE.xs,
  },
  cardBody: {
    flex: 1,
    gap: SPACE.xs,
    paddingVertical: SPACE.xs,
  },
  cardTitle: {
    ...TYPE.titleMd,
    color: COLORS.text,
  },
  cardInfo: {
    ...TYPE.caption,
    ...TABULAR,
    color: COLORS.muted,
  },
  cardSynopsis: {
    ...TYPE.bodySm,
    color: COLORS.textSoft,
  },
});
