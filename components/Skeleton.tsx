import { useEffect, useState } from "react";
import { Animated, DimensionValue, StyleProp, View, ViewStyle } from "react-native";
import { exploreStyles } from "../styles/exploreStyles";
import { homeStyles } from "../styles/homeStyles";
import { COLORS, RADIUS, SPACE } from "../styles/theme";

// Kotak abu-abu yang berdenyut, pengganti konten selama data dimuat
export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const [opacity] = useState(() => new Animated.Value(0.4));

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[{ backgroundColor: COLORS.border, borderRadius: RADIUS.sm }, style, { opacity }]}
    />
  );
}

const line = (width: DimensionValue, height = 12) => <Skeleton style={{ width, height }} />;

// Kerangka Beranda: film unggulan + dua baris poster
export function HomeSkeleton() {
  return (
    <View accessibilityLabel="Memuat film">
      <Skeleton style={homeStyles.hero} />
      {[0, 1].map((row) => (
        <View key={row} style={homeStyles.section}>
          <View style={homeStyles.sectionHeader}>{line(150, 20)}</View>
          <View style={[homeStyles.rowContent, { flexDirection: "row", gap: SPACE.md, overflow: "hidden" }]}>
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={homeStyles.rowCard}>
                <Skeleton style={homeStyles.rowPoster} />
                {line("90%")}
                {line("40%")}
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

// Kerangka daftar Jelajah: kartu dengan poster di kiri, teks di kanan
export function ListSkeleton() {
  return (
    <View style={{ gap: SPACE.md }} accessibilityLabel="Memuat film">
      {[0, 1, 2, 3, 4].map((i) => (
        <View key={i} style={exploreStyles.card}>
          <Skeleton style={exploreStyles.posterWrapper} />
          <View style={[exploreStyles.cardBody, { gap: SPACE.md }]}>
            {line("70%", 16)}
            {line("45%")}
            {line("95%")}
          </View>
        </View>
      ))}
    </View>
  );
}
