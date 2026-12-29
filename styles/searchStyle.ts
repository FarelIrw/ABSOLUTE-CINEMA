import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACE, TYPE } from "./theme";

export const searchStyles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACE.md,
    marginHorizontal: SPACE.lg,
    marginTop: SPACE.lg,
    minHeight: 48,
  },
  wrapFocused: {
    borderColor: COLORS.text,
  },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: TYPE.bodyMd.fontSize,
    paddingVertical: 0,
  },
  clear: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACE.xxl,
    paddingHorizontal: SPACE.xl,
    gap: SPACE.md,
  },
  emptyTitle: {
    ...TYPE.titleMd,
    color: COLORS.text,
    textAlign: "center",
  },
  emptyText: {
    ...TYPE.bodySm,
    color: COLORS.muted,
    textAlign: "center",
  },
});
