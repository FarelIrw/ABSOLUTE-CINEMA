import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import AppIcon from "./AppIcon";
import { COLORS, TABULAR, ratingColor } from "../styles/theme";

interface RatingBadgeProps {
  rating: number;
  size?: "inline" | "sm" | "md" | "lg";
  overlay?: boolean; // true: latar gelap transparan (di atas poster)
  style?: StyleProp<ViewStyle>;
}

// inline: bintang + angka tanpa latar (daftar Favorit); sm/md: lencana di atas poster
const SIZES = {
  inline: { icon: 14, text: 12, line: 16, weight: "500", padV: 0, padH: 0 },
  sm: { icon: 13, text: 12, line: 16, weight: "500", padV: 4, padH: 8 },
  md: { icon: 14, text: 12, line: 16, weight: "500", padV: 4, padH: 8 },
  lg: { icon: 16, text: 16, line: 20, weight: "700", padV: 5, padH: 10 },
} as const;

// Lencana rating: ikon bintang vektor menggantikan emoji (tampil sama di semua perangkat).
// Warna: hijau jika rating > 8, selain itu kuning (aturan yang sama seperti sebelumnya).
export default function RatingBadge({ rating, size = "md", overlay = true, style }: RatingBadgeProps) {
  const s = SIZES[size];
  const color = ratingColor(rating);

  return (
    <View
      style={[
        styles.base,
        { paddingVertical: s.padV, paddingHorizontal: s.padH },
        overlay && styles.overlay,
        style,
      ]}
      accessible
      accessibilityLabel={`Rating ${rating} dari 10`}
    >
      <AppIcon name="star" size={s.icon} color={color} />
      <Text
        style={[
          styles.text,
          { color, fontSize: s.text, lineHeight: s.line, fontWeight: s.weight },
        ]}
      >
        {rating}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 8,
  },
  overlay: { backgroundColor: COLORS.badge },
  text: { ...TABULAR },
});
