import AppIcon, { AppIconName } from "./AppIcon";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SPACE, TYPE } from "../styles/theme";

interface StateViewProps {
  icon?: AppIconName; // tanpa icon + loading => spinner
  loading?: boolean;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

// Tampilan satu pola untuk keadaan: memuat, kosong, dan gagal.
// Pemakai tinggal mengisi teks + (opsional) tombol aksi.
export default function StateView({
  icon,
  loading,
  title,
  message,
  actionLabel,
  onAction,
}: StateViewProps) {
  return (
    <View style={styles.wrap} accessibilityLiveRegion="polite">
      {loading ? (
        <ActivityIndicator size="large" color={COLORS.text} />
      ) : icon ? (
        <AppIcon name={icon} size={48} color={COLORS.muted} />
      ) : null}
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACE.xl,
    paddingVertical: SPACE.xxl,
    gap: SPACE.md,
  },
  title: {
    ...TYPE.titleMd,
    color: COLORS.text,
    textAlign: "center",
  },
  message: {
    ...TYPE.bodySm,
    color: COLORS.muted,
    textAlign: "center",
  },
  button: {
    marginTop: SPACE.sm,
    minHeight: 48,
    paddingHorizontal: SPACE.xl,
    paddingVertical: SPACE.md,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.text,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.7 },
  buttonText: { ...TYPE.labelLg, color: COLORS.bg },
});
