import { useMemo } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { formatDuration } from "../functions/movieUtils";
import { MovieDetails } from "../functions/tmdb";
import { homeStyles } from "../styles/homeStyles";
import { Movie } from "../types/movie";
import BottomFade, { FadeStop } from "./BottomFade";
import MovieRow from "./MovieRow";
import Poster from "./Poster";
import RatingBadge from "./RatingBadge";
import ScreenHeader from "./ScreenHeader";

// Gradasi hero sesuai desain: bawah = warna latar penuh, tengah 55%, atas transparan
const HERO_FADE: FadeStop[] = [
  { at: 0, opacity: 1 },
  { at: 0.5, opacity: 0.55 },
  { at: 1, opacity: 0 },
];

interface HomeScreenProps {
  movies: Movie[]; // data gabungan manual + TMDB (allMovies dari App)
  details: Record<number, MovieDetails>;
  onSeeAll: () => void; // pindah ke tab Jelajah
  onMoviePress: (movie: Movie) => void; // buka layar detail film
};

// Layar Beranda: film unggulan + baris "Rating Tertinggi" dan "Film Terbaru".
// Hanya membaca data dari App, tidak memanggil TMDB sendiri.
export default function HomeScreen({ movies, details, onSeeAll, onMoviePress }: HomeScreenProps) {
  // Urutan rating tertinggi -> terendah (salinan, array asli tidak diubah)
  const topRated = useMemo(
    () => [...movies].sort((a, b) => b.rating - a.rating),
    [movies]
  );

  // Urutan tahun rilis terbaru -> terlama
  const newest = useMemo(
    () => [...movies].sort((a, b) => b.year - a.year),
    [movies]
  );

  const featured = topRated[0];
  const featuredPoster = featured ? details[featured.id]?.posterUrl : null;

  return (
    <View style={homeStyles.container}>
      <ScreenHeader title="Absolute Cinema" subtitle="Tonton film favoritmu" />

      <ScrollView contentContainerStyle={homeStyles.content} showsVerticalScrollIndicator={false}>
        {featured && (
          <Pressable
            style={({ pressed }) => [homeStyles.hero, pressed && { opacity: 0.7 }]}
            onPress={() => onMoviePress(featured)}
            accessibilityRole="button"
            accessibilityLabel={`Film unggulan: ${featured.title}`}
            accessibilityHint="Buka detail film"
          >
            <Poster
              uri={featuredPoster}
              title={featured.title}
              style={homeStyles.heroImage}
              textSize={22}
            />

            {/* Gradasi di bawah poster agar teks terbaca */}
            <BottomFade height={360} maxOpacity={1} stops={HERO_FADE} />

            <View style={homeStyles.heroInfo}>
              <View style={homeStyles.heroTagRow}>
                <Text style={homeStyles.heroTag}>UNGGULAN</Text>
                <RatingBadge rating={featured.rating} size="md" />
              </View>
              <Text style={homeStyles.heroTitle} numberOfLines={2}>
                {featured.title}
              </Text>
              <Text style={homeStyles.heroMeta} numberOfLines={1}>
                {featured.genre.join(", ")} • {featured.year} •{" "}
                {formatDuration(featured.duration)}
              </Text>

              <View style={homeStyles.heroCta}>
                <Text style={homeStyles.heroCtaText}>Lihat Detail</Text>
              </View>
            </View>
          </Pressable>
        )}

        <MovieRow
          title="Rating Tertinggi"
          movies={topRated.slice(0, 6)}
          details={details}
          onSeeAll={onSeeAll}
          onMoviePress={onMoviePress}
        />
        <MovieRow
          title="Film Terbaru"
          movies={newest.slice(0, 6)}
          details={details}
          onSeeAll={onSeeAll}
          onMoviePress={onMoviePress}
        />
      </ScrollView>
    </View>
  );
}