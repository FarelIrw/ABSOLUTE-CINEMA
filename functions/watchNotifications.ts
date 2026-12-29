import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Channel Android yang sama dengan fitur notifikasi lain (Khairus / push film baru),
// supaya pengaturan suara & prioritas konsisten dan tidak ada channel ganda.
const CHANNEL_ID = "cinema-reminders";

export type ReminderKey = "demo" | "hour" | "tonight";

export const REMINDER_OPTIONS: { key: ReminderKey; label: string }[] = [
  { key: "demo", label: "5 detik lagi" }, // khusus demo di depan aslab
  { key: "hour", label: "1 jam lagi" },
  { key: "tonight", label: "Malam ini 20.00" },
];

interface MovieRef {
  id: number;
  title: string;
}

// ID tetap per film -> menekan tombol berkali-kali menggantikan notifikasi lama, tidak menumpuk
const favoriteId = (movieId: number) => `favorite-saved-${movieId}`;
const reminderId = (movieId: number) => `watch-reminder-${movieId}`;

// Siapkan channel + izin. Mengembalikan false bila notifikasi tidak bisa dipakai.
async function ensureReady(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: "Pengingat film",
      importance: Notifications.AndroidImportance.MAX,
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.status === "granted") return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.status === "granted";
}

// Waktu "Malam ini 20.00"; bila sudah lewat, dijadwalkan besok jam 20.00
function nextTonight(): { date: Date; label: string } {
  const date = new Date();
  date.setHours(20, 0, 0, 0);
  if (date.getTime() <= Date.now() + 60_000) {
    date.setDate(date.getDate() + 1);
    return { date, label: "Besok 20.00" };
  }
  return { date, label: "Malam ini 20.00" };
}

// 2) Konfirmasi instan saat film ditambahkan ke favorit.
// Gagal/ditolak izin dianggap tidak apa-apa: favorit tetap tersimpan, hanya tanpa notifikasi.
export async function notifyFavoriteSaved(movie: MovieRef): Promise<void> {
  try {
    if (!(await ensureReady())) return;
    await Notifications.scheduleNotificationAsync({
      identifier: favoriteId(movie.id),
      content: {
        title: "Tersimpan di Favorit! ❤️",
        body: `"${movie.title}" siap kamu tonton kapan saja.`,
        data: { movieId: movie.id }, // diketuk -> NotificationRouter membuka detail film
        sound: "default",
      },
      trigger: { channelId: CHANNEL_ID }, // tampil langsung
    });
  } catch {
    // abaikan
  }
}

// 1) Pengingat nonton. Mengembalikan teks waktu untuk ditampilkan ke user.
export async function scheduleWatchReminder(movie: MovieRef, option: ReminderKey): Promise<string> {
  if (!(await ensureReady())) {
    throw new Error("Izin notifikasi belum diberikan. Aktifkan di pengaturan perangkat.");
  }

  let label = "";
  let trigger: Notifications.NotificationTriggerInput;

  if (option === "tonight") {
    const target = nextTonight();
    label = target.label;
    trigger = {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: target.date,
      channelId: CHANNEL_ID,
    };
  } else {
    const seconds = option === "demo" ? 5 : 60 * 60;
    label = option === "demo" ? "5 detik lagi" : "1 jam lagi";
    trigger = {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      channelId: CHANNEL_ID,
    };
  }

  await Notifications.scheduleNotificationAsync({
    identifier: reminderId(movie.id), // menjadwalkan ulang = mengganti pengingat lama
    content: {
      title: `Waktunya nonton ${movie.title}! 🎬`,
      body: "Yuk lanjutkan nonton sekarang.",
      data: { movieId: movie.id },
      sound: "default",
    },
    trigger,
  });

  return label;
}

export async function cancelWatchReminder(movieId: number): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(reminderId(movieId));
}
