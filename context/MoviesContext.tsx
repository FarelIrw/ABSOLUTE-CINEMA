import * as Notifications from "expo-notifications";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { AppState } from "react-native";
import { movies } from "../data/movies";
import { applyDetails, fetchMovieDetails, MovieDetails } from "../functions/tmdb";
import { supabase } from "../lib/supabase";
import { Movie } from "../types/movie";

type MoviesContextValue = {
  allMovies: Movie[]; // data manual + TMDB
  details: Record<number, MovieDetails>; // data TMDB per film (kunci = id film)
};

const MoviesContext = createContext<MoviesContextValue>({ allMovies: movies, details: {} });

// Dulu logika ini ada di App.tsx. Sekarang tiap layar adalah file sendiri (expo-router),
// jadi data dibagikan lewat Context supaya semua layar bisa memakainya
// dan TMDB cukup dipanggil SEKALI di sini.
export function MoviesProvider({ children }: { children: ReactNode }) {
  const [details, setDetails] = useState<Record<number, MovieDetails>>({});

  const [uploaded, setUploaded] = useState<Movie[]>([]); // film dari tabel Supabase

  // Muat film yang diunggah; muat ulang saat app dibuka lagi atau ada notifikasi masuk
  useEffect(() => {
    let ignore = false;

    async function loadUploaded() {
      const { data, error } = await supabase.from("movies").select("*").order("id");
      if (ignore || error) return;
      setUploaded(
        data.map((row) => ({
          id: row.id,
          title: row.title,
          genre: row.genre,
          year: row.year,
          rating: Number(row.rating),
          duration: row.duration,
          synopsis: row.synopsis,
          trailerUrl: row.trailer_url ?? "",
        }))
      );
    }

    loadUploaded();
    const appState = AppState.addEventListener("change", (state) => {
      if (state === "active") loadUploaded();
    });
    const received = Notifications.addNotificationReceivedListener(() => loadUploaded());

    return () => {
      ignore = true;
      appState.remove();
      received.remove();
    };
  }, []);

  const catalog = useMemo(() => [...movies, ...uploaded], [uploaded]);

  useEffect(() => {
    let ignore = false;

    for (const movie of catalog) {
      fetchMovieDetails(movie.title, movie.year).then((data) => {
        if (!ignore && data) {
          setDetails((prev) => ({ ...prev, [movie.id]: data }));
        }
      });
    }

    return () => {
      ignore = true;
    };
  }, [catalog]);

  const allMovies = useMemo(
    () => catalog.map((movie) => applyDetails(movie, details[movie.id])),
    [catalog, details]
  );

  return (
    <MoviesContext.Provider value={{ allMovies, details }}>
      {children}
    </MoviesContext.Provider>
  );
}

export function useMovies() {
  return useContext(MoviesContext);
}
