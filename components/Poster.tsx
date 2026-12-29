import { useState } from "react";
import { Image, ImageStyle, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { COLORS } from "../styles/theme";

interface PosterProps {
  uri?: string | null;
  title: string; // dipakai untuk teks pengganti & label aksesibilitas
  style: StyleProp<ImageStyle>; // ukuran + radius dari pemanggil
  textSize?: number;
  resizeMode?: "cover" | "contain";
}

// Poster film dengan cadangan: bila URL kosong ATAU gagal dimuat (offline, 404),
// tampil kotak berisi judul, bukan area kosong.
export default function Poster({ uri, title, style, textSize = 13, resizeMode = "cover" }: PosterProps) {
  // Yang dicatat adalah URL yang gagal; bila URL berganti (data TMDB datang menyusul)
  // otomatis dicoba lagi tanpa perlu effect.
  const [failedUri, setFailedUri] = useState<string | null>(null);

  if (uri && failedUri !== uri) {
    return (
      <Image
        source={{ uri }}
        style={[styles.base, style]}
        resizeMode={resizeMode}
        onError={() => setFailedUri(uri)}
        accessibilityIgnoresInvertColors
        accessibilityLabel={`Poster ${title}`}
      />
    );
  }

  return (
    <View style={[styles.base, styles.fallback, style as StyleProp<ViewStyle>]}>
      <Text style={[styles.fallbackText, { fontSize: textSize }]} numberOfLines={5}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { backgroundColor: COLORS.surface },
  fallback: {
    backgroundColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
  },
  fallbackText: {
    color: COLORS.text,
    fontWeight: "600",
    textAlign: "center",
  },
});