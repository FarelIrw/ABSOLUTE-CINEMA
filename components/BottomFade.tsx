import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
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
// Dibuat dari pita-pita tipis dengan kurva ease-in supaya halus.
const STEPS = 24;
const DEFAULT_LAYERS = Array.from({ length: STEPS }, (_, i) => Math.pow((i + 1) / STEPS, 1.6));

// Interpolasi linear antar titik gradasi
function opacityAt(stops: FadeStop[], t: number): number {
  const sorted = [...stops].sort((a, b) => a.at - b.at);
  if (t <= sorted[0].at) return sorted[0].opacity;
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1];
    const next = sorted[i];
    if (t <= next.at) {
      const ratio = (t - prev.at) / (next.at - prev.at);
      return prev.opacity + (next.opacity - prev.opacity) * ratio;
    }
  }
  return sorted[sorted.length - 1].opacity;
}

export default function BottomFade({ height, maxOpacity = 0.92, stops }: BottomFadeProps) {
  const layers = useMemo(() => {
    if (!stops) return DEFAULT_LAYERS;
    const count = Math.max(8, Math.ceil(height / 8)); // ~8px per pita
    return Array.from({ length: count }, (_, i) => opacityAt(stops, 1 - (i + 0.5) / count));
  }, [height, stops]);

  return (
    <View style={[styles.wrap, { height }]} pointerEvents="none">
      {layers.map((o, i) => (
        <View key={i} style={{ flex: 1, backgroundColor: COLORS.bg, opacity: Math.min(maxOpacity, o) }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", left: 0, right: 0, bottom: 0 },
});
