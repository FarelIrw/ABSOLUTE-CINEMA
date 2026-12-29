import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, SPACE, TABULAR, TYPE } from "../styles/theme";

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  right?: ReactNode; // aksi opsional di kanan judul
}

// Header seragam untuk semua tab. Tinggi atasnya mengikuti safe-area perangkat
// (notch / status bar), bukan angka tetap.
export default function ScreenHeader({ title, subtitle, right }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + SPACE.lg }]}>
      <View style={styles.row}>
        <View style={styles.texts}>
          <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingBottom: SPACE.lg,
    paddingHorizontal: SPACE.xl,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  texts: { flex: 1 },
  title: {
    ...TYPE.headlineLg,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPE.bodySm,
    ...TABULAR,
    color: COLORS.muted,
  },
});
