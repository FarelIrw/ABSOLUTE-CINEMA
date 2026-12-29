import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACE, TABULAR, TYPE } from "./theme";

// External style: dipakai oleh app/movie/[id].tsx
export const detailStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingBottom: SPACE.xxl },
  posterWrap: {
    width: "100%",
    height: 360,
    backgroundColor: COLORS.surface,
    overflow: "hidden",
  },
  poster: { width: "100%", height: 360 },
  posterPlaceholder: {
    width: "100%",
    height: 360,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    padding: SPACE.xxl,
  },
  posterPlaceholderText: {
    ...TYPE.headlineMd,
    color: COLORS.text,
    textAlign: "center",
  },
  // Tombol bulat melayang di atas poster (posisi atas ditambah safe-area di layar)
  roundButton: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.overlay,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: { left: SPACE.lg },
  favoriteButton: { right: SPACE.lg },

  // Isi tarik ke atas sedikit supaya menyatu dengan gradasi poster
  body: { paddingHorizontal: SPACE.xl, marginTop: -SPACE.xxl, gap: SPACE.xl },
  headerBlock: { gap: SPACE.md },
  title: { ...TYPE.headlineDetail, color: COLORS.text },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: SPACE.md,
  },
  metaItem: { flexDirection: "row", alignItems: "center", gap: SPACE.xs },
  meta: { ...TYPE.bodySm, ...TABULAR, color: COLORS.muted },
  rating: { ...TYPE.labelMd, ...TABULAR },

  genreRow: { flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm },
  genreChip: {
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.chip,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.sm,
  },
  genreText: { ...TYPE.labelMd, color: COLORS.text },

  section: { gap: SPACE.sm },
  sectionTitle: { ...TYPE.titleLg, color: COLORS.text },
  sectionLabel: {
    ...TYPE.labelSm,
    color: COLORS.muted,
    textTransform: "uppercase",
  },
  synopsis: { ...TYPE.bodyMd, color: COLORS.textSoft },

  actions: { gap: SPACE.md },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACE.sm,
    minHeight: 48,
    backgroundColor: COLORS.text,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACE.md,
    paddingHorizontal: SPACE.xl,
  },
  buttonText: { ...TYPE.labelLg, color: COLORS.bg },
  buttonSecondary: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingVertical: SPACE.md,
    paddingHorizontal: SPACE.lg,
  },
  buttonSecondaryText: { ...TYPE.labelMd, color: COLORS.text },
  buttonRow: { flexDirection: "row", gap: SPACE.md },
  buttonHalf: { flex: 1 },
  pressed: { opacity: 0.7 },

  // Kartu "film berikutnya"
  nextCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACE.md,
  },
  nextPosterWrap: {
    width: 40,
    height: 60,
    borderRadius: RADIUS.sm,
    overflow: "hidden",
    backgroundColor: COLORS.border,
  },
  nextPoster: { width: 40, height: 60, borderRadius: RADIUS.sm },
  nextTexts: { flex: 1, gap: SPACE.xs },
  nextTitle: { ...TYPE.labelMd, color: COLORS.text },
  nextMeta: { ...TYPE.caption, ...TABULAR, color: COLORS.muted },

  // Pengingat nonton
  reminderButton: { flexDirection: "row", gap: SPACE.sm },
  reminderOptions: { flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm },
  reminderStatus: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  reminderStatusText: { ...TYPE.caption, color: COLORS.textSoft },
  reminderCancel: { ...TYPE.labelMd, color: COLORS.red },

  inlineError: { color: COLORS.red, fontSize: 13, marginTop: 12 },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
});
