
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppIcon from "../../components/AppIcon";
import BottomFade, { FadeStop } from "../../components/BottomFade";
import Poster from "../../components/Poster";
import { useAuth } from "../../context/AuthContext";
import { useMovies } from "../../context/MoviesContext";
import { formatDuration } from "../../functions/movieUtils";
import { supabase } from "../../lib/supabase";
import { detailStyles as s } from "../../styles/detailStyles";
import { COLORS, SPACE, ratingColor } from "../../styles/theme";
import TrailerPlayer from "../../components/Player";

// Gradasi poster sesuai desain: bawah = warna latar penuh, tengah 45%, atas transparan
const POSTER_FADE: FadeStop[] = [
  { at: 0, opacity: 1 },
  { at: 0.5, opacity: 0.45 },
  { at: 1, opacity: 0 },
];

// Layar detail (route "/movie/:id"), mis. /movie/3
export default function MovieDetail() {
  const router = useRouter();
  const { allMovies, details } = useMovies();
  const { session, user } = useAuth();
  const insets = useSafeAreaInsets(); // posisi tombol melayang mengikuti notch / status bar

  // [id] pada nama file -> dibaca lewat useLocalSearchParams (selalu bertipe string)
  const { id } = useLocalSearchParams<{ id: string }>();
  const index = allMovies.findIndex((m) => String(m.id) === id);
  const movie = allMovies[index];

  const [liked, setLiked] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  const togglingRef = useRef(false);

  // Sinkronkan status favorit dari Supabase saat film atau user berubah
  useEffect(() => {
    let ignore = false;

    async function syncFavoriteStatus() {
      if (!user || !movie) {
        if (!ignore) setLiked(false);
        return;
      }

      const { data, error } = await supabase
        .from("favorites")
        .select("id")
        .eq("user_id", user.id)
        .eq("movie_id", movie.id)
        .maybeSingle();

      if (!ignore && !error) {
        setLiked(Boolean(data));
      }
    }

    syncFavoriteStatus();
    return () => {
      ignore = true;
    };
  }, [user, movie]);

  // Tombol hati: tamu diarahkan ke layar masuk, pengguna yang sudah login menyimpan ke Supabase
  const handleFavorite = async () => {
    if (!movie) return;

    if (!session || !user) {
      router.push("/sign-in");
      return;
    }

    if (togglingRef.current) return;
    togglingRef.current = true;
    setSavingFavorite(true);

    const nextLiked = !liked;
    setLiked(nextLiked); // Optimistic UI

    try {
      if (nextLiked) {
        const { error } = await supabase.from("favorites").insert({
          user_id: user.id,
          movie_id: movie.id,
        });
        if (error) setLiked(!nextLiked); // Rollback jika gagal
      } else {
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("movie_id", movie.id);
        if (error) setLiked(!nextLiked); // Rollback jika gagal
      }
    } catch {
      setLiked(!nextLiked);
    } finally {
      togglingRef.current = false;
      setSavingFavorite(false);
    }
  };

  // Catat ke riwayat tontonan saat trailer diputar
  const saveHistory = () => {
    if (!user || !movie) return;
    supabase
      .from("watch_history")
      .upsert({ user_id: user.id, movie_id: movie.id, watched_at: new Date().toISOString() })
      .then(({ error }) => {
        if (error) console.warn("[riwayat]", error.message);
      });
  };

  // Tombol kembali. canGoBack() false jika layar ini dibuka langsung (mis. dari link),
  // tidak ada layar sebelumnya, maka diganti ke Beranda.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));

  if (!movie) {
    return (
      <View style={[s.container, s.notFound]}>
        <Text style={{ color: "#fff", fontSize: 18 }}>Film tidak ditemukan</Text>
        <Pressable
          onPress={goBack}
          style={[s.button, { marginTop: 16, paddingHorizontal: 24 }]}
        >
          <Text style={s.buttonText}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  const posterUrl = details[movie.id]?.posterUrl;
  const next = allMovies[(index + 1) % allMovies.length]; // film berikutnya (melingkar)
  const isLiked = Boolean(session && liked);

  return (
    <View style={s.container}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.posterWrap}>
          {posterUrl ? (
            <Image
              source={{ uri: posterUrl }}
              style={s.poster}
              resizeMode="cover"
            />
          ) : (
            <View style={s.posterPlaceholder}>
              <Text style={s.posterPlaceholderText}>{movie.title}</Text>
            </View>
          )}

          {/* Gradasi di bawah poster agar menyatu dengan isi */}
          <BottomFade height={480} maxOpacity={1} stops={POSTER_FADE} />
        </View>

        <View style={s.body}>
          <View style={s.headerBlock}>
            <Text style={s.title}>{movie.title}</Text>

            <View style={s.metaRow}>
              <View style={s.metaItem}>
                <AppIcon name="star" size={16} color={ratingColor(movie.rating)} />
                <Text style={[s.rating, { color: ratingColor(movie.rating) }]}>
                  {movie.rating}
                </Text>
              </View>
              <Text style={s.meta}>•</Text>
              <View style={s.metaItem}>
                <AppIcon name="calendar-blank-outline" size={16} color={COLORS.muted} />
                <Text style={s.meta}>{movie.year}</Text>
              </View>
              <Text style={s.meta}>•</Text>
              <View style={s.metaItem}>
                <AppIcon name="clock-outline" size={16} color={COLORS.muted} />
                <Text style={s.meta}>{formatDuration(movie.duration)}</Text>
              </View>
            </View>

            <View style={s.genreRow}>
              {movie.genre.map((g) => (
                <Pressable
                  key={g}
                  style={({ pressed }) => [s.genreChip, pressed && s.pressed]}
                  // navigate() + params: ke tab Jelajah dengan filter genre terpilih
                  onPress={() =>
                    router.navigate({ pathname: "/explore", params: { genre: g } })
                  }
                >
                  <Text style={s.genreText}>{g}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={s.section}>
            <Text style={s.sectionTitle}>Sinopsis</Text>
            <Text style={s.synopsis}>{movie.synopsis}</Text>
          </View>

          {/* Pemutar Trailer */}
          <View style={s.section}>
            <TrailerPlayer
              key={movie.id}
              videoUrl={movie.trailerUrl}
              title={movie.title}
              onPlay={saveHistory}
            />
          </View>

          {/* Tombol favorit utama: memakai handler yang sama dengan tombol hati di atas poster */}
          <Pressable
            style={({ pressed }) => [s.button, pressed && s.pressed]}
            onPress={handleFavorite}
            disabled={savingFavorite}
            accessibilityRole="button"
            accessibilityLabel={isLiked ? "Hapus dari favorit" : "Tambah ke favorit"}
          >
            {savingFavorite ? (
              <ActivityIndicator size="small" color={COLORS.bg} />
            ) : (
              <AppIcon
                name={isLiked ? "heart" : "heart-outline"}
                size={20}
                color={isLiked ? COLORS.red : COLORS.bg}
              />
            )}
            <Text style={s.buttonText}>
              {isLiked ? "Tersimpan di Favorit" : "Tambah ke Favorit"}
            </Text>
          </Pressable>

          <View style={s.section}>
            <Text style={s.sectionLabel}>Film berikutnya</Text>
            {/* push(): menumpuk layar detail baru; tekan Kembali untuk mundur satu per satu */}
            <Pressable
              style={({ pressed }) => [s.nextCard, pressed && s.pressed]}
              onPress={() => router.push(`/movie/${next.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`Film berikutnya: ${next.title}`}
            >
              <View style={s.nextPosterWrap}>
                <Poster
                  uri={details[next.id]?.posterUrl}
                  title={next.title}
                  style={s.nextPoster}
                  textSize={8}
                />
              </View>
              <View style={s.nextTexts}>
                <Text style={s.nextTitle} numberOfLines={1}>
                  {next.title}
                </Text>
                <Text style={s.nextMeta} numberOfLines={1}>
                  {next.genre.join(", ")} • {next.year} • {formatDuration(next.duration)}
                </Text>
              </View>
              <AppIcon name="chevron-right" size={20} color={COLORS.muted} />
            </Pressable>
          </View>

          <View style={s.buttonRow}>
            {/* back(): kembali ke layar sebelumnya */}
            <Pressable
              style={({ pressed }) => [s.buttonSecondary, s.buttonHalf, pressed && s.pressed]}
              onPress={goBack}
            >
              <Text style={s.buttonSecondaryText}>Kembali</Text>
            </Pressable>

            {/* replace(): mengganti layar ini dengan Beranda (tidak bisa back ke sini) */}
            <Pressable
              style={({ pressed }) => [s.buttonSecondary, s.buttonHalf, pressed && s.pressed]}
              onPress={() => router.replace("/")}
            >
              <Text style={s.buttonSecondaryText}>Ke Beranda</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          s.roundButton,
          s.backButton,
          { top: insets.top + SPACE.lg },
          pressed && s.pressed,
        ]}
        onPress={goBack}
        hitSlop={8}
        accessibilityLabel="Kembali"
      >
        <AppIcon name="arrow-left" size={22} color={COLORS.text} />
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          s.roundButton,
          s.favoriteButton,
          { top: insets.top + SPACE.lg },
          pressed && s.pressed,
        ]}
        onPress={handleFavorite}
        disabled={savingFavorite}
        hitSlop={8}
        accessibilityLabel={
          liked ? "Hapus dari favorit" : "Tambah ke favorit"
        }
      >
        {savingFavorite ? (
          <ActivityIndicator size="small" color={COLORS.text} />
        ) : (
          <AppIcon
            name={isLiked ? "heart" : "heart-outline"}
            size={22}
            color={isLiked ? COLORS.red : COLORS.text}
          />
        )}
      </Pressable>
    </View>
  );
}
