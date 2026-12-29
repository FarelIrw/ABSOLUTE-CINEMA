import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACE, TYPE } from "./theme";

// Warna aksen halaman akun (ungu seperti desain). Ganti di sini bila mau warna lain.
export const ACCENT = "#8b5cf6";

export const accountStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: SPACE.lg, gap: SPACE.lg, paddingBottom: 40 },
  topBar: { flexDirection: "row", alignItems: "center", gap: SPACE.lg, padding: SPACE.lg },
  topTitle: { ...TYPE.titleLg, color: COLORS.text },

  center: { alignItems: "center", gap: SPACE.sm },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.border,
    overflow: "hidden",
  },
  avatarLetter: { color: COLORS.text, fontWeight: "800" },
  camera: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 36,
    height: 36,
    borderRadius: RADIUS.pill,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
  },
  link: { ...TYPE.labelLg, color: ACCENT },

  name: { ...TYPE.titleLg, color: COLORS.text },
  muted: { ...TYPE.bodySm, color: COLORS.muted, textAlign: "center" },
  badge: {
    ...TYPE.caption,
    color: COLORS.text,
    backgroundColor: "#166534",
    paddingHorizontal: SPACE.md,
    paddingVertical: SPACE.xs,
    borderRadius: RADIUS.pill,
    overflow: "hidden",
  },
  heading: { ...TYPE.titleMd, color: COLORS.text },

  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  userCard: { flexDirection: "row", alignItems: "center", gap: SPACE.lg, padding: SPACE.lg, borderColor: ACCENT },
  row: { flexDirection: "row", alignItems: "center", gap: SPACE.lg, padding: SPACE.lg, minHeight: 56 },
  divider: { borderTopWidth: 1, borderTopColor: COLORS.border },
  flex: { flex: 1 },
  rowText: { ...TYPE.bodyMd, color: COLORS.text },
  label: { ...TYPE.caption, color: COLORS.muted },
  stat: { alignItems: "center", padding: SPACE.lg, gap: SPACE.xs },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.md,
    paddingHorizontal: SPACE.lg,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    marginTop: SPACE.sm,
  },
  input: { flex: 1, color: COLORS.text, fontSize: 15, paddingVertical: SPACE.md },

  primary: {
    backgroundColor: ACCENT,
    borderRadius: RADIUS.lg,
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  outline: {
    flexDirection: "row",
    gap: SPACE.sm,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.red,
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: { ...TYPE.labelLg, color: COLORS.text },
  dangerText: { ...TYPE.labelLg, color: COLORS.red },
  message: { ...TYPE.bodySm, color: COLORS.errorSoft, textAlign: "center" },
  success: { color: COLORS.successSoft },
  pressed: { opacity: 0.7 },
});
