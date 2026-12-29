import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";
import { Screen } from "../components/AccountUI";
import AppIcon from "../components/AppIcon";
import Poster from "../components/Poster";
import { useAuth } from "../context/AuthContext";
import { useMovies } from "../context/MoviesContext";
import { supabase } from "../lib/supabase";
import { accountStyles as s } from "../styles/accountStyles";
import { COLORS, RADIUS } from "../styles/theme";

type Row = { movie_id: number; watched_at: string };

export default function History() {
  const router = useRouter();
  const { user } = useAuth();
  const userId = user?.id;
  const { allMovies, details } = useMovies();
  const [rows, setRows] = useState<Row[] | null>(null); // null = masih memuat
  const [failed, setFailed] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      supabase
        .from("watch_history")
        .select("movie_id, watched_at")
        .eq("user_id", userId)
        .order("watched_at", { ascending: false })
        .then(({ data, error }) => {
          setFailed(Boolean(error));
          setRows(data ?? []);
        });
    }, [userId])
  );

  const clear = async () => {
    if (!userId) return;
    const { error } = await supabase.from("watch_history").delete().eq("user_id", userId);
    if (error) Alert.alert("Gagal", "Riwayat belum terhapus. Coba lagi.");
    else setRows([]);
  };

  const confirmClear = () =>
    Alert.alert("Hapus semua riwayat?", undefined, [
      { text: "Batal", style: "cancel" },
      { text: "Hapus", style: "destructive", onPress: clear },
    ]);

  // Gabungkan riwayat dengan data film
  const items = (rows ?? []).flatMap((row) => {
    const movie = allMovies.find((m) => m.id === Number(row.movie_id));
    return movie ? [{ movie, watchedAt: new Date(row.watched_at) }] : [];
  });

  return (
    <Screen title="Riwayat Tontonan">
      {rows === null ? (
        <ActivityIndicator color={COLORS.text} />
      ) : failed ? (
        <Text style={s.message}>Riwayat gagal dimuat. Periksa koneksi.</Text>
      ) : items.length === 0 ? (
        <Text style={s.muted}>Belum ada film yang ditonton.</Text>
      ) : (
        <>
          {items.map(({ movie, watchedAt }) => (
            <Pressable
              key={movie.id}
              style={({ pressed }) => [s.card, s.row, pressed && s.pressed]}
              onPress={() => router.push(`/movie/${movie.id}`)}
              accessibilityRole="button"
              accessibilityLabel={movie.title}
            >
              <Poster
                uri={details[movie.id]?.posterUrl}
                title={movie.title}
                style={{ width: 56, height: 84, borderRadius: RADIUS.sm }}
                textSize={8}
              />
              <View style={s.flex}>
                <Text style={s.rowText} numberOfLines={2}>{movie.title}</Text>
                <Text style={s.label}>
                  {watchedAt.toLocaleString("id-ID", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </View>
              <AppIcon name="chevron-right" size={20} color={COLORS.muted} />
            </Pressable>
          ))}
          <Pressable style={s.outline} onPress={confirmClear} accessibilityRole="button">
            <Text style={s.dangerText}>Hapus Riwayat</Text>
          </Pressable>
        </>
      )}
    </Screen>
  );
}
