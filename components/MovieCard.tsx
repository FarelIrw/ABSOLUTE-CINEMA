import { Pressable, Text, View } from "react-native";
import { formatDuration } from "../functions/movieUtils";
import { exploreStyles } from "../styles/exploreStyles";
import { Movie } from "../types/movie";
import Poster from "./Poster";
import RatingBadge from "./RatingBadge";

interface MovieCardProps {
  movie: Movie;
  posterUrl?: string | null;
  onPress?: () => void; // dipanggil saat kartu ditekan
};

export default function MovieCard({ movie, posterUrl, onPress }: MovieCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [exploreStyles.card, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={`${movie.title}, ${movie.year}, rating ${movie.rating}`}
      accessibilityHint="Buka detail film"
    >
      <View style={exploreStyles.posterWrapper}>
        <Poster uri={posterUrl} title={movie.title} style={exploreStyles.poster} />
        <RatingBadge rating={movie.rating} size="sm" style={exploreStyles.ratingBadge} />
      </View>

      <View style={exploreStyles.cardBody}>
        <Text style={exploreStyles.cardTitle} numberOfLines={2}>
          {movie.title}
        </Text>

        <Text style={exploreStyles.cardInfo} numberOfLines={2}>
          {movie.genre.join(", ")} • {movie.year} • {formatDuration(movie.duration)}
        </Text>

        <Text style={exploreStyles.cardSynopsis} numberOfLines={3}>
          {movie.synopsis}
        </Text>
      </View>
    </Pressable>
  );
}