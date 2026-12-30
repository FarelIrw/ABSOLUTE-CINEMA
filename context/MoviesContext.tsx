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
  loading: boolean; // true sampai pengambilan pertama dari Supabase selesai
};

const MoviesContext = createContext<MoviesContextValue>({ allMovies: movies, details: {}, loading: false });

// Dulu logika ini ada di App.tsx. Sekarang tiap layar adalah file sendiri (expo-router),
// jadi data dibagikan lewat Context supaya semua layar bisa memakainya
// dan TMDB cukup dipanggil SEKALI di sini.
export function MoviesProvider({ children }: { children: ReactNode }) {
  const [details, setDetails] = useState<Record<number, MovieDetails>>({});

  const [loading, setLoading] = useState(true);
  const [uploaded, setUploaded] = useState<Movie[]>([]); // film dari tabel Supabase

  // Muat film yang diunggah; muat ulang saat tabel berubah (Realtime),
  // app dibuka lagi, atau ada notifikasi masuk
  useEffect(() => {
    let ignore = false;
    let latestRequest = 0;

    async function loadUploaded() {
      const request = ++latestRequest;
      const { data, error } = await supabase.from("movies").select("*").order("id");
      // Abaikan balasan lama agar film yang sudah dihapus tidak muncul lagi
      if (ignore || request !== latestRequest) return;
      setLoading(false); // berhasil atau gagal, skeleton dihentikan
      if (error) return;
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
    // Tambah, ubah, dan hapus di tabel "movies" langsung memuat ulang daftar.
    // Nama channel dibuat unik agar tidak bentrok saat effect dijalankan ulang.
    const channel = supabase
      .channel(`movies-changes-${Date.now()}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "movies" }, () =>
        loadUploaded()
      )
      .subscribe((status) => {
        // Ambil perubahan yang terlewat sebelum tersambung / saat koneksi putus
        if (status === "SUBSCRIBED") loadUploaded();
      });
    const appState = AppState.addEventListener("change", (state) => {
      if (state === "active") loadUploaded();
    });
    const received = Notifications.addNotificationReceivedListener(() => loadUploaded());

    return () => {
      ignore = true;
      appState.remove();
      received.remove();
      supabase.removeChannel(channel);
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
    <MoviesContext.Provider value={{ allMovies, details, loading }}>
      {children}
    </MoviesContext.Provider>
  );
}

export function useMovies() {
  return useContext(MoviesContext);
}
