import * as Notifications from "expo-notifications";
import { useRootNavigationState, useRouter, type Href } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { resolveNotificationRoute } from "../functions/notificationRouting";

/**
 * Penerima notifikasi + perutean dalam aplikasi (Modul 6).
 * Dipasang SEKALI di root layout, di dalam <AuthProvider>, dan tidak menggambar apa pun.
 *
 * Tiga kondisi aplikasi saat notifikasi masuk:
 *  - FOREGROUND : addNotificationReceivedListener   (notifikasi tiba, app terbuka)
 *                 + addNotificationResponseReceivedListener (user mengetuk bannernya)
 *  - BACKGROUND : addNotificationResponseReceivedListener (user mengetuk dari tray)
 *  - COLD START : getLastNotificationResponse()     (app mati, dibuka lewat ketukan notifikasi;
 *                 listener belum terpasang saat ketukan terjadi, jadi harus dibaca manual)
 */
export default function NotificationRouter() {
  const router = useRouter();
  const { session, loading } = useAuth();
  const navigationState = useRootNavigationState();
  const navigatorReady = Boolean(navigationState?.key);

  // Tujuan yang menunggu giliran (karena sesi belum siap / belum login / navigator belum siap).
  const [pendingRoute, setPendingRoute] = useState<Href | null>(null);
  // Mencegah satu ketukan diproses dua kali (cold start bisa memicu listener DAN getLastNotificationResponse).
  const handledKey = useRef<string | null>(null);

  const handleResponse = useCallback((response: Notifications.NotificationResponse | null) => {
    if (!response) return;
    // Hanya ketukan biasa pada notifikasi (bukan tombol aksi / swipe dismiss).
    if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;

    const key = `${response.notification.request.identifier}:${response.actionIdentifier}`;
    if (handledKey.current === key) return;
    handledKey.current = key;

    const route = resolveNotificationRoute(response.notification.request.content.data);
    if (route) setPendingRoute(route);
    Notifications.clearLastNotificationResponse();
  }, []);

  // 1) Pasang listener + baca respons cold start, sekali saja.
  useEffect(() => {
    handleResponse(Notifications.getLastNotificationResponse());

    // Foreground: notifikasi tiba saat app terbuka. Banner ditampilkan oleh setNotificationHandler di _layout.
    const receivedSub = Notifications.addNotificationReceivedListener((notification) => {
      if (__DEV__) {
        console.log("[notif] diterima (foreground):", notification.request.content.data);
      }
    });

    // Foreground + background: user mengetuk notifikasi.
    const responseSub = Notifications.addNotificationResponseReceivedListener(handleResponse);

    return () => {
      receivedSub.remove();
      responseSub.remove();
    };
  }, [handleResponse]);

  // 2) Eksekusi navigasi hanya bila semuanya siap.
  //    - loading     : sesi masih dipulihkan dari SecureStore -> tunggu, jangan balapan dengan AuthGate
  //    - !session    : belum login -> AuthGate mengarahkan ke /sign-in; tujuan tetap disimpan,
  //                    dan dijalankan otomatis setelah login berhasil
  useEffect(() => {
    if (!pendingRoute || !navigatorReady || loading || !session) return;
    router.push(pendingRoute);
    setPendingRoute(null);
  }, [pendingRoute, navigatorReady, loading, session, router]);

  return null;
}