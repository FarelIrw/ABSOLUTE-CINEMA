import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import MovieCard from "../../components/MovieCard";
import ScreenHeader from "../../components/ScreenHeader";
import { ListSkeleton } from "../../components/Skeleton";
import SearchBar, { SearchEmpty } from "../../components/SearchBar";
import { useMovies } from "../../context/MoviesContext";
import {
  getAverageRating,
  getMoviesByGenre,
  searchMovies,
} from "../../functions/movieUtils";
import { exploreStyles } from "../../styles/exploreStyles";
import { Genre } from "../../types/movie";

type Filter = Genre | "Semua";

const filters: Filter[] = [
  "Semua",
  "Action",
  "Animation",
  "Drama",
  "Horror",
  "Sci-Fi",
  "Thriller",
];

// Tab Jelajah (route "/explore")
export default function Explore() {
  const router = useRouter();
  const { allMovies, details, loading } = useMovies();
  const [query, setQuery] = useState("");

  // Genre disimpan di PARAMETER URL (/explore?genre=Drama), bukan di state.
  // Jadi layar lain (mis. layar detail) bisa membuka Jelajah dengan filter tertentu.
  const { genre } = useLocalSearchParams<{ genre?: string }>();
  const selected: Filter = filters.includes(genre as Filter) ? (genre as Filter) : "Semua";

  const genreMovies =
    selected === "Semua" ? allMovies : getMoviesByGenre(allMovies, selected as Genre);
  const visibleMovies = searchMovies(genreMovies, query);

  return (
    <View style={exploreStyles.container}>
      <ScreenHeader
        title="Jelajah"
        subtitle={`${visibleMovies.length} film • Rata-rata rating ${
          visibleMovies.length > 0 ? getAverageRating(visibleMovies).toFixed(1) : "-"
        }`}
      />

      <SearchBar value={query} onChangeText={setQuery} />

      <View style={exploreStyles.chipsWrap}>
        <FlatList
          horizontal
          data={filters}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={exploreStyles.chipsContent}
          renderItem={({ item }) => (
            <Pressable
              // setParams() mengubah parameter layar ini tanpa pindah halaman
              onPress={() => router.setParams({ genre: item })}
              style={({ pressed }) => [
                exploreStyles.chip,
                item === selected && exploreStyles.chipActive,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: item === selected }}
            >
              <Text
                style={[
                  exploreStyles.chipText,
                  item === selected && exploreStyles.chipTextActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={loading ? [] : visibleMovies}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={exploreStyles.listContent}
        ItemSeparatorComponent={() => <View style={exploreStyles.listSeparator} />}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            posterUrl={details[item.id]?.posterUrl}
            onPress={() => router.push(`/movie/${item.id}`)}
          />
        )}
        ListEmptyComponent={loading ? <ListSkeleton /> : <SearchEmpty />}
      />
    </View>
  );
}
