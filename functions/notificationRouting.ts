import type { Href } from "expo-router";

// Layar tab yang boleh dituju lewat payload `data.screen`.
// Whitelist ini penting: data push berasal dari luar aplikasi, jadi jangan percaya begitu saja.
const SCREEN_ROUTES: Record<string, Href> = {
  home: "/",
  explore: "/explore",
  favorites: "/favorites",
  subscription: "/subscription",
  profile: "/profile",
  notifications: "/notifications",
  tabbaru: "/tabbaru",
};

/**
 * Menerjemahkan payload `data` sebuah notifikasi menjadi rute expo-router.
 *
 * Format payload yang didukung (urutan prioritas):
 *   1. { movieId: 550 }        -> /movie/550   (detail film)
 *   2. { screen: "favorites" } -> /favorites   (salah satu layar di whitelist)
 *   3. { url: "/movie/550" }   -> dipakai apa adanya bila diawali "/"
 * Selain itu -> null (notifikasi hanya dibuka, tidak pindah layar).
 */
export function resolveNotificationRoute(
  data: Record<string, unknown> | null | undefined
): Href | null {
  if (!data) return null;

  const { movieId, screen, url } = data;

  if (typeof movieId === "number" || typeof movieId === "string") {
    const id = String(movieId).trim();
    if (/^\d+$/.test(id)) return `/movie/${id}` as Href;
  }

  if (typeof screen === "string" && screen in SCREEN_ROUTES) {
    return SCREEN_ROUTES[screen];
  }

  if (typeof url === "string" && url.startsWith("/")) {
    return url as Href;
  }

  return null;
}