import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, RADIUS, SPACE, TABULAR, TOUCH, TYPE } from "../styles/theme";
import AppIcon, { AppIconName } from "./AppIcon";

const BRAND = "#E50914"; // merah khas Absolute Cinema (sama dengan layar notifikasi)

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  right?: ReactNode; // aksi opsional di kanan judul (mis. <HeaderIconButton />)
}

// Header seragam untuk semua tab. Tinggi atasnya mengikuti safe-area perangkat
// (notch / status bar), bukan angka tetap.
// Tampilan: menyatu dengan latar layar, ada garis aksen merah pendek di atas judul,
// dan garis tipis di bawah sebagai pemisah halus (bukan blok warna terpisah).
export default function ScreenHeader({ title, subtitle, right }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + SPACE.md }]}>
      <View style={styles.row}>
        <View style={styles.texts}>
          <View style={styles.accent} />
          <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {right}
      </View>
    </View>
  );
}

// Tombol ikon bulat untuk sisi kanan header (area sentuh 44pt)
export function HeaderIconButton({
  icon,
  onPress,
  label,
}: {
  icon: AppIconName;
  onPress: () => void;
  label: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
    >
      <AppIcon name={icon} size={22} color={COLORS.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingBottom: SPACE.lg,
    paddingHorizontal: SPACE.xl,
    backgroundColor: COLORS.bg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACE.md,
  },
  texts: { flex: 1 },
  accent: {
    width: 28,
    height: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: BRAND,
    marginBottom: SPACE.sm,
  },
  title: {
    ...TYPE.headlineMd,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPE.bodySm,
    ...TABULAR,
    color: COLORS.muted,
    marginTop: 2,
  },
  iconButton: {
    width: TOUCH,
    height: TOUCH,
    borderRadius: RADIUS.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pressed: { opacity: 0.7 },
});
