import { useEventListener } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import * as ScreenOrientation from "expo-screen-orientation";
import { useEffect, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";

type TrailerPlayerProps = {
  /** Direct URL file .mp4 dari Supabase Storage */
  videoUrl?: string;
  title?: string;
  /** Dipanggil saat video mulai diputar */
  onPlay?: () => void;
};

export default function TrailerPlayer({ videoUrl, title, onPlay }: TrailerPlayerProps) {
  const videoRef = useRef<VideoView>(null);

  const player = useVideoPlayer(videoUrl ?? null, (p) => {
    p.loop = false;
  });

  useEventListener(player, "playingChange", ({ isPlaying }) => {
    if (isPlaying) onPlay?.();
  });

  // Buka kunci orientasi saat player aktif agar bisa rotate otomatis ke landscape
  useEffect(() => {
    if (!videoUrl) return;

    ScreenOrientation.unlockAsync();

    // Saat layar ditutup/keluar, kembalikan ke portrait
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, [videoUrl]);

  if (!videoUrl) {
    return (
      <View style={styles.card}>
        <View style={[styles.videoWrap, styles.empty]}>
          <Text style={styles.emptyText}>Video belum tersedia</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.videoWrap}>
        <VideoView
          ref={videoRef}
          style={styles.video}
          player={player}
          allowsPictureInPicture
          contentFit="contain"
          accessibilityLabel={title ? `Trailer ${title}` : "Trailer film"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#16161d",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.14)",
    padding: 8,
    overflow: "hidden",
  },
  videoWrap: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#000",
    borderRadius: 10,
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  captionBar: {
    paddingTop: 8,
    paddingHorizontal: 4,
    paddingBottom: 2,
  },
  captionText: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 12,
    fontWeight: "500",
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#111117",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(255, 255, 255, 0.18)",
  },
  emptyText: {
    color: "#9ca3af",
    fontSize: 14,
  },
});