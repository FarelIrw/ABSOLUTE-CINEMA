import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Screen } from "../components/AccountUI";
import Poster from "../components/Poster";
import { ListSkeleton } from "../components/Skeleton";
import SwipeToDismiss from "../components/SwipeToDismiss";
import { useAuth } from "../context/AuthContext";
import { useMovies } from "../context/MoviesContext";
import { supabase } from "../lib/supabase";
import { accountStyles as s } from "../styles/accountStyles";
import { RADIUS } from "../styles/theme";

type Item = { id: number; title: string; created_at: string };

// Riwayat notifikasi film baru (route "/inbox"), diambil dari tabel "movies".
// Geser notifikasi ke kiri/kanan untuk menghapusnya.
export default function Inbox() {
  const router = useRouter();
  const { user } = useAuth();
  const userId = user?.id;
  const { allMovies, details } = useMovies();
  const [items, setItems] = useState<Item[] | null>(null); // null = masih memuat
  const [error, setError] = useState<string | null>(null);

  // Dimuat ulang saat layar dibuka, dan saat jumlah film berubah (Realtime)
  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      let ignore = false;

      async function load() {
        const [films, dismissed] = await Promise.all([
          supabase
            .from("movies")
            .select("id, title, created_at")
            .gte("id", 1000) // id di bawah 1000 = film bawaan, bukan film baru
            .order("created_at", { ascending: false })
            .limit(50),
          supabase.from("dismissed_notifications").select("movie_id").eq("user_id", userId),
        ]);
        if (ignore) return;
        if (films.error || dismissed.error) {
          setError("Notifikasi gagal dimuat. Periksa koneksi.");
          setItems((prev) => prev ?? []);
          return;
        }
        const hidden = new Set(dismissed.data.map((row) => Number(row.movie_id)));
        setError(null);
        setItems(films.data.filter((film) => !hidden.has(Number(film.id))));
      }

      load();
      return () => {
        ignore = true;
      };
      // allMovies.length sengaja dipakai sebagai pemicu muat ulang
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userId, allMovies.length])
  );

  const dismiss = async (id: number) => {
    if (!userId) return;
    const removed = items?.find((item) => item.id === id);
    if (!removed) return;
    setItems((prev) => prev?.filter((item) => item.id !== id) ?? null);
    const { error: failed } = await supabase
      .from("dismissed_notifications")
      .insert({ user_id: userId, movie_id: id });
    // 23505 = sudah pernah ditutup, anggap berhasil
    if (failed && failed.code !== "23505") {
      setError("Notifikasi belum terhapus. Coba lagi.");
      setItems((prev) =>
        prev ? [...prev, removed].sort((a, b) => b.created_at.localeCompare(a.created_at)) : prev
      );
    }
  };

  return (
    <Screen title="Notifikasi">
      {error && <Text style={s.message}>{error}</Text>}
      {items === null ? (
        <ListSkeleton />
      ) : items.length === 0 ? (
        !error && <Text style={s.muted}>Belum ada notifikasi.</Text>
      ) : (
        items.map((item) => (
          <SwipeToDismiss key={item.id} onDismiss={() => dismiss(item.id)}>
            <View style={[s.card, s.row]}>
              <Pressable
                style={({ pressed }) => [s.flex, s.row, { padding: 0 }, pressed && s.pressed]}
                onPress={() => router.push(`/movie/${item.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`Film baru: ${item.title}`}
                // Pengganti geser untuk pengguna pembaca layar
                accessibilityActions={[{ name: "dismiss", label: "Hapus notifikasi" }]}
                onAccessibilityAction={(e) => {
                  if (e.nativeEvent.actionName === "dismiss") dismiss(item.id);
                }}
              >
                <Poster
                  uri={details[item.id]?.posterUrl}
                  title={item.title}
                  style={{ width: 48, height: 72, borderRadius: RADIUS.sm }}
                  textSize={7}
                />
                <View style={s.flex}>
                  <Text style={s.label}>Film baru</Text>
                  <Text style={s.rowText} numberOfLines={2}>{item.title}</Text>
                  <Text style={s.label}>
                    {new Date(item.created_at).toLocaleString("id-ID", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>
              </Pressable>
            </View>
          </SwipeToDismiss>
        ))
      )}
    </Screen>
  );
}
