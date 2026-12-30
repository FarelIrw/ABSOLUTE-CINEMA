import { useMemo } from "react";
import { ScrollView, View } from "react-native";
import { MovieDetails } from "../functions/tmdb";
import { homeStyles } from "../styles/homeStyles";
import { Movie } from "../types/movie";
import HeroCarousel from "./HeroCarousel";
import MovieRow from "./MovieRow";
import HomeHeader from "./HomeHeader";
import { HomeSkeleton } from "./Skeleton";

interface HomeScreenProps {
  movies: Movie[]; // data gabungan manual + TMDB (allMovies dari App)
  details: Record<number, MovieDetails>;
  loading: boolean;
  onSeeAll: () => void; // pindah ke tab Jelajah
  onMoviePress: (movie: Movie) => void; // buka layar detail film
};

// Layar Beranda: film unggulan + baris "Rating Tertinggi" dan "Film Terbaru".
// Hanya membaca data dari App, tidak memanggil TMDB sendiri.
export default function HomeScreen({ movies, details, loading, onSeeAll, onMoviePress }: HomeScreenProps) {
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

  return (
    <View style={homeStyles.container}>
      <HomeHeader />

      {loading ? (
        <HomeSkeleton />
      ) : (
      <ScrollView contentContainerStyle={homeStyles.content} showsVerticalScrollIndicator={false}>
        {/* Carousel: 5 film dengan rating tertinggi */}
        <HeroCarousel
          movies={topRated.slice(0, 5)}
          details={details}
          onMoviePress={onMoviePress}
        />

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
      )}
    </View>
  );
}