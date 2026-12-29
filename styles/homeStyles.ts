import { StyleSheet } from "react-native";
import { COLORS, NAV_CLEARANCE, RADIUS, SPACE, TABULAR, TYPE } from "./theme";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  // (header dipindah ke components/ScreenHeader.tsx; key dipertahankan)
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
  subtitle: {
    color: COLORS.muted,
    marginTop: 4,
  },
  content: {
    paddingBottom: NAV_CLEARANCE, // ruang untuk navbar melayang
  },

  // Film unggulan (poster besar dengan info di bagian bawah)
  hero: {
    height: 360,
    marginHorizontal: SPACE.lg,
    marginTop: SPACE.lg,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    backgroundColor: COLORS.surface,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.border,
    padding: 16,
  },
  heroPlaceholderText: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  heroInfo: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: SPACE.xl,
    gap: SPACE.sm,
  },
  heroTagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.sm,
  },
  heroTag: {
    ...TYPE.caption,
    fontWeight: "700",
    letterSpacing: 0.3,
    color: COLORS.bg,
    backgroundColor: COLORS.gold,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.xs,
    borderRadius: RADIUS.sm,
    overflow: "hidden",
  },
  heroTitle: {
    ...TYPE.headlineMd,
    color: COLORS.text,
  },
  heroMeta: {
    ...TYPE.bodySm,
    ...TABULAR,
    color: COLORS.textSoft,
  },
  heroCta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACE.xs,
    minHeight: 48,
    paddingHorizontal: SPACE.xl,
    paddingVertical: SPACE.md,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.text,
  },
  heroCtaText: {
    ...TYPE.labelLg,
    color: COLORS.bg,
  },

  // Titik penanda slide carousel
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: SPACE.sm,
    marginTop: SPACE.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.border,
  },
  dotActive: {
    width: 20,
    backgroundColor: COLORS.brand,
  },

  // Baris horizontal (Rating Tertinggi, Film Terbaru)
  section: {
    marginTop: SPACE.xxl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACE.lg,
    marginBottom: SPACE.md,
  },
  sectionTitle: {
    ...TYPE.titleLg,
    color: COLORS.text,
  },
  seeAllBtn: {
    justifyContent: "center",
    paddingLeft: SPACE.sm,
  },
  seeAll: {
    ...TYPE.labelMd,
    color: COLORS.muted,
  },
  rowContent: {
    paddingHorizontal: SPACE.lg,
    paddingBottom: SPACE.xs,
  },
  rowSeparator: {
    width: SPACE.md,
  },
  rowCard: {
    width: 116,
    gap: SPACE.sm,
  },
  rowPoster: {
    width: 116,
    height: 174,
    borderRadius: RADIUS.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  rowBadge: {
    position: "absolute",
    top: SPACE.sm,
    right: SPACE.sm,
  },
  rowTexts: {
    gap: SPACE.xs,
  },
  rowTitle: {
    ...TYPE.labelMd,
    color: COLORS.text,
  },
  rowYear: {
    ...TYPE.caption,
    ...TABULAR,
    color: COLORS.muted,
  },
});