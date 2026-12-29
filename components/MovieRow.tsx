import { FlatList, Pressable, Text, View } from "react-native";
import { MovieDetails } from "../functions/tmdb";
import { homeStyles } from "../styles/homeStyles";
import { Movie } from "../types/movie";
import Poster from "./Poster";
import RatingBadge from "./RatingBadge";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  details: Record<number, MovieDetails>; // data TMDB per film (untuk poster)
  onSeeAll?: () => void;
  onMoviePress?: (movie: Movie) => void; // dipanggil saat poster ditekan
};

// Satu baris film yang bisa digeser ke samping, dengan judul section di atasnya
export default function MovieRow({ title, movies, details, onSeeAll, onMoviePress }: MovieRowProps) {
  return (
    <View style={homeStyles.section}>
      <View style={homeStyles.sectionHeader}>
        <Text style={homeStyles.sectionTitle} accessibilityRole="header">
          {title}
        </Text>
        {onSeeAll && (
          <Pressable
            onPress={onSeeAll}
            style={homeStyles.seeAllBtn}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel={`Lihat semua ${title}`}
          >
            <Text style={homeStyles.seeAll}>Lihat semua</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        horizontal
        data={movies}
        keyExtractor={(item) => String(item.id)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={homeStyles.rowContent}
        ItemSeparatorComponent={() => <View style={homeStyles.rowSeparator} />}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [homeStyles.rowCard, pressed && { opacity: 0.7 }]}
            onPress={() => onMoviePress?.(item)}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}, ${item.year}, rating ${item.rating}`}
          >
            <Poster
              uri={details[item.id]?.posterUrl}
              title={item.title}
              style={homeStyles.rowPoster}
              textSize={12}
            />
            <RatingBadge rating={item.rating} size="sm" style={homeStyles.rowBadge} />

            <View style={homeStyles.rowTexts}>
              <Text style={homeStyles.rowTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={homeStyles.rowYear}>{item.year}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}