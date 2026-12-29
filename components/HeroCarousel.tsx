import { useEffect, useRef, useState } from "react";
import { FlatList, Pressable, Text, useWindowDimensions, View } from "react-native";
import { formatDuration } from "../functions/movieUtils";
import { MovieDetails } from "../functions/tmdb";
import { homeStyles } from "../styles/homeStyles";
import { Movie } from "../types/movie";
import BottomFade, { FadeStop } from "./BottomFade";
import Poster from "./Poster";
import RatingBadge from "./RatingBadge";

// Gradasi hero: bawah = warna latar penuh, tengah 55%, atas transparan
const HERO_FADE: FadeStop[] = [
  { at: 0, opacity: 1 },
  { at: 0.5, opacity: 0.55 },
  { at: 1, opacity: 0 },
];

const AUTOPLAY_MS = 4000; // jeda sebelum pindah slide

interface HeroCarouselProps {
  movies: Movie[];
  details: Record<number, MovieDetails>;
  onMoviePress: (movie: Movie) => void;
}

export default function HeroCarousel({ movies, details, onMoviePress }: HeroCarouselProps) {
  const { width } = useWindowDimensions(); // satu slide = selebar layar
  const listRef = useRef<FlatList<Movie>>(null);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  // Geser otomatis; berhenti sementara saat jari sedang menggeser
  useEffect(() => {
    if (dragging || movies.length < 2) return;

    const timer = setTimeout(() => {
      listRef.current?.scrollToIndex({ index: (index + 1) % movies.length, animated: true });
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [index, dragging, movies.length]);

  // Saat layar diputar, lebar slide berubah: sejajarkan lagi ke slide pertama
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [width]);

  return (
    <View>
      <FlatList
        ref={listRef}
        data={movies}
        keyExtractor={(movie) => String(movie.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        scrollEventThrottle={16}
        onScroll={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        onScrollBeginDrag={() => setDragging(true)}
        onScrollEndDrag={() => setDragging(false)}
        renderItem={({ item }) => (
          <View style={{ width }}>
            <Pressable
              style={({ pressed }) => [homeStyles.hero, pressed && { opacity: 0.7 }]}
              onPress={() => onMoviePress(item)}
              accessibilityRole="button"
              accessibilityLabel={`Film unggulan: ${item.title}`}
              accessibilityHint="Buka detail film"
            >
              <Poster
                uri={details[item.id]?.posterUrl}
                title={item.title}
                style={homeStyles.heroImage}
                textSize={22}
              />

              {/* Gradasi di bawah poster agar teks terbaca */}
              <BottomFade height={360} maxOpacity={1} stops={HERO_FADE} />

              <View style={homeStyles.heroInfo}>
                <View style={homeStyles.heroTagRow}>
                  <Text style={homeStyles.heroTag}>UNGGULAN</Text>
                  <RatingBadge rating={item.rating} size="md" />
                </View>
                <Text style={homeStyles.heroTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={homeStyles.heroMeta} numberOfLines={1}>
                  {item.genre.join(", ")} • {item.year} • {formatDuration(item.duration)}
                </Text>

                <View style={homeStyles.heroCta}>
                  <Text style={homeStyles.heroCtaText}>Lihat Detail</Text>
                </View>
              </View>
            </Pressable>
          </View>
        )}
      />

      {/* Titik penanda slide */}
      <View style={homeStyles.dots}>
        {movies.map((movie, i) => (
          <View key={movie.id} style={[homeStyles.dot, i === index && homeStyles.dotActive]} />
        ))}
      </View>
    </View>
  );
}