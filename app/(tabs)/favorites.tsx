import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppIcon from "../../components/AppIcon";
import RatingBadge from "../../components/RatingBadge";
import ScreenHeader from "../../components/ScreenHeader";
import StateView from "../../components/StateView";
import { useAuth } from "../../context/AuthContext";
import { useMovies } from "../../context/MoviesContext";
import { supabase } from "../../lib/supabase";
import { exploreStyles } from "../../styles/exploreStyles";
import { COLORS, NAV_CLEARANCE, RADIUS, SPACE, TABULAR, TYPE } from "../../styles/theme";

interface FavoriteRow {
  movie_id: number;
  created_at: string;
}

export default function FavoritesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { allMovies, details } = useMovies();

  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchFavorites = useCallback(
    async (isRefresh = false) => {
      if (!user) {
        setFavoriteIds([]);
        setLoading(false);
        setRefreshing(false);
        return;
      }

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setErrorMsg(null);

      try {
        const { data, error } = await supabase
          .from("favorites")
          .select("movie_id, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (error) {
          setErrorMsg("Gagal memuat daftar favorit.");
          return;
        }

        const rows = (data ?? []) as FavoriteRow[];
        setFavoriteIds(rows.map((row) => Number(row.movie_id)));
      } catch {
        setErrorMsg("Terjadi kesalahan jaringan saat memuat favorit.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [user]
  );

  // Muat ulang setiap kali tab Favorites dibuka agar perubahan dari halaman detail langsung terlihat
  useFocusEffect(
    useCallback(() => {
      fetchFavorites(false);
    }, [fetchFavorites])
  );

  const favoriteMovies = useMemo(() => {
    const movieMap = new Map(allMovies.map((m) => [m.id, m]));
    return favoriteIds
      .map((id) => movieMap.get(id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [allMovies, favoriteIds]);

  const handleRemoveFavorite = async (movieId: number) => {
    if (!user || removingId === movieId) return;

    const previousIds = favoriteIds;
    setRemovingId(movieId);
    setErrorMsg(null);
    // Optimistic UI: hapus langsung dari daftar
    setFavoriteIds((prev) => prev.filter((id) => id !== movieId));

    try {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("movie_id", movieId);

      if (error) {
        // Rollback jika gagal
        setFavoriteIds(previousIds);
        setErrorMsg("Gagal menghapus film dari favorit.");
      }
    } catch {
      setFavoriteIds(previousIds);
      setErrorMsg("Terjadi kesalahan saat menghapus favorit.");
    } finally {
      setRemovingId(null);
    }
  };

  if (loading && !refreshing) {
    return (
      <View style={[exploreStyles.container, styles.center]}>
        <ActivityIndicator size="large" color="#ffffff" />
        <Text style={styles.hintText}>Memuat daftar favorit...</Text>
      </View>
    );
  }

  return (
    <View style={exploreStyles.container}>
      <ScreenHeader
        title="Favorit Saya"
        subtitle={
          user ? `${favoriteMovies.length} film • ${user.callsign}` : "Masuk untuk menyimpan favorit"
        }
      />

      {errorMsg ? (
        <View style={styles.errorBox}>
          <AppIcon name="alert-outline" size={18} color={COLORS.errorSoft} />
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      ) : null}

      <FlatList
        data={favoriteMovies}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[styles.listContent, errorMsg ? styles.listContentAfterError : null]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchFavorites(true)}
            tintColor="#ffffff"
          />
        }
        ListEmptyComponent={
          <StateView
            icon="heart-outline"
            title="Belum ada film favorit"
            message="Simpan film yang ingin kamu tonton nanti dari halaman jelajah."
            actionLabel="Jelajahi Film"
            onAction={() => router.navigate("/explore")}
          />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Pressable
              style={({ pressed }) => [styles.cardMain, pressed && styles.pressed]}
              onPress={() =>
                router.push({
                  pathname: "/movie/[id]",
                  params: { id: String(item.id) },
                })
              }
            >
              {details[item.id]?.posterUrl ? (
                <Image
                  source={{ uri: details[item.id].posterUrl as string }}
                  style={styles.poster}
                />
              ) : (
                <View style={[styles.poster, styles.posterPlaceholder]}>
                  <Text style={styles.placeholderText}>NO IMG</Text>
                </View>
              )}

              <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.meta}>
                  {item.year ?? "-"} • {item.genre.length > 0 ? item.genre.join(", ") : "Film"}
                </Text>
                <RatingBadge rating={item.rating} size="inline" overlay={false} />
              </View>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.removeBtn,
                removingId === item.id && styles.disabledBtn,
                pressed && styles.pressed,
              ]}
              onPress={() => handleRemoveFavorite(item.id)}
              disabled={removingId === item.id}
              accessibilityRole="button"
              accessibilityLabel={`Hapus ${item.title} dari favorit`}
            >
              {removingId === item.id ? (
                <ActivityIndicator size="small" color={COLORS.red} />
              ) : (
                <AppIcon name="trash-can-outline" size={20} color={COLORS.red} />
              )}
            </Pressable>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  hintText: {
    ...TYPE.bodySm,
    color: COLORS.mutedAlt,
    marginTop: SPACE.sm,
    textAlign: "center",
  },
  listContent: {
    paddingHorizontal: SPACE.lg,
    paddingTop: SPACE.lg,
    paddingBottom: NAV_CLEARANCE,
  },
  listContentAfterError: {
    paddingTop: SPACE.md,
  },
  separator: {
    height: SPACE.md,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.sm,
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderColor: "rgba(239, 68, 68, 0.4)",
    borderWidth: 1,
    borderRadius: RADIUS.base,
    padding: SPACE.md,
    marginHorizontal: SPACE.lg,
    marginTop: SPACE.lg,
  },
  errorText: {
    flex: 1,
    ...TYPE.bodySm,
    color: COLORS.errorSoft,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.borderAlt,
    borderRadius: RADIUS.md,
    padding: SPACE.md,
    gap: SPACE.md,
  },
  cardMain: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: SPACE.md,
  },
  poster: {
    width: 58,
    height: 87,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.chipAlt,
  },
  posterPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    ...TYPE.navLabel,
    color: COLORS.mutedAlt,
  },
  info: {
    flex: 1,
    gap: SPACE.xs,
  },
  title: {
    ...TYPE.titleMd,
    color: COLORS.text,
  },
  meta: {
    ...TYPE.caption,
    ...TABULAR,
    color: COLORS.mutedAlt,
  },
  removeBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.buttonAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  disabledBtn: {
    opacity: 0.6,
  },
});
