import { Platform, StyleSheet, View, ViewStyle } from "react-native";
import { COLORS } from "../styles/theme";

// Titik gradasi: at 0 = tepi bawah, 1 = tepi atas; opacity = kepekatan warna latar di titik itu
export interface FadeStop {
  at: number;
  opacity: number;
}

interface BottomFadeProps {
  height: number;
  maxOpacity?: number; // 1 = menyatu penuh dengan warna latar di tepi bawah
  stops?: FadeStop[]; // gradasi 3 titik ala desain (mis. bawah 1 -> tengah 0.55 -> atas 0)
}

// Gradasi transparan -> warna latar di tepi bawah gambar, tanpa library tambahan.
// Memakai gradasi bawaan React Native, jadi mulus tanpa garis-garis.
const DEFAULT_STOPS: FadeStop[] = [
  { at: 0, opacity: 1 },
  { at: 0.25, opacity: 0.63 },
  { at: 0.5, opacity: 0.33 },
  { at: 0.75, opacity: 0.11 },
  { at: 1, opacity: 0 },
];

// COLORS.bg (#rrggbb) + opacity -> #rrggbbaa
function withAlpha(opacity: number): string {
  const alpha = Math.round(opacity * 255).toString(16).padStart(2, "0");
  return `${COLORS.bg}${alpha}`;
}

export default function BottomFade({ height, maxOpacity = 0.92, stops = DEFAULT_STOPS }: BottomFadeProps) {
  const colors = [...stops]
    .sort((a, b) => a.at - b.at)
    .map((stop) => `${withAlpha(Math.min(maxOpacity, stop.opacity))} ${stop.at * 100}%`);
  const gradient = `linear-gradient(to top, ${colors.join(", ")})`;

  return (
    <View
      style={[
        styles.wrap,
        // react-native-web memakai nama CSS biasa, Android/iOS memakai nama experimental_
        Platform.OS === "web"
          ? ({ height, backgroundImage: gradient } as ViewStyle)
          : { height, experimental_backgroundImage: gradient },
      ]}
      pointerEvents="none"
    />
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", left: 0, right: 0, bottom: 0 },
});