import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as Device from "expo-device";
import { AndroidImportance } from "expo-notifications";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useMovies } from "../context/MoviesContext";
import { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { isRunningInExpoGo } from "expo";

const CHANNEL_ID = "cinema-reminders";

async function prepareNotificationChannel() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: "Pengingat film",
      description: "Notifikasi dan pengingat dari Absolute Cinema",
      importance: AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#E50914",
    });
  }
}

async function ensureNotificationPermission() {
  const current = await Notifications.getPermissionsAsync();
  if (current.status === "granted") return;

  const requested = await Notifications.requestPermissionsAsync();
  if (requested.status !== "granted") {
    throw new Error("Izin notifikasi belum diberikan.");
  }
}

async function registerForPushNotifications() {
  if (Platform.OS === "web") {
    throw new Error("Pendaftaran push token hanya tersedia di Android dan iOS.");
  }
  if (Platform.OS === "android" && isRunningInExpoGo()) {
    throw new Error(
      "Expo Go Android tidak mendukung pendaftaran push token. Gunakan development build; notifikasi lokal tetap bisa diuji."
    );
  }
  if (!Device.isDevice) {
    throw new Error("Token push perlu didaftarkan dari perangkat fisik, bukan emulator.");
  }

  await prepareNotificationChannel();
  const current = await Notifications.getPermissionsAsync();
  const permission =
    current.status === "granted"
      ? current
      : await Notifications.requestPermissionsAsync();

  if (permission.status !== "granted") {
    throw new Error("Izin notifikasi belum diberikan. Aktifkan izin lalu coba lagi.");
  }

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) {
    throw new Error(
      "EAS projectId belum tersedia. Jalankan `npx eas-cli@latest init`, lalu isi extra.eas.projectId di app.json."
    );
  }

  const token = await Notifications.getExpoPushTokenAsync({ projectId });
  return token.data;
}

export default function NotificationsScreen() {
  const { allMovies } = useMovies();
  const [busy, setBusy] = useState(false);
  const [pushBusy, setPushBusy] = useState(false);
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [scheduledId, setScheduledId] = useState<string | null>(null);
  const [scheduledLabel, setScheduledLabel] = useState<string | null>(null);

  const runNotificationAction = async (
    action: () => Promise<string | void>,
    successMessage: string,
    scheduledText?: string
  ) => {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      await ensureNotificationPermission();
      const id = await action();
      if (id) {
        setScheduledId(scheduledText ? id : null);
        setScheduledLabel(scheduledText ?? null);
      }
      setMessage(successMessage);
    } catch (error) {
      if (Platform.OS === "web") {
        setMessage("Notifikasi lokal hanya dapat diuji di aplikasi Android atau iOS, bukan browser.");
      } else if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("Notifikasi gagal dibuat. Periksa izin notifikasi di pengaturan perangkat.");
      }
    } finally {
      setBusy(false);
    }
  };

  const showInstantNotification = () =>
    runNotificationAction(
      () =>
        Notifications.scheduleNotificationAsync({
          content: {
            title: "Selamat menonton! 🎬",
            body: "Jelajahi film pilihanmu di Absolute Cinema.",
            sound: "default",
          },
          trigger: null,
        }),
      "Notifikasi lokal langsung dikirim."
    );

  const scheduleFiveSecondNotification = () =>
    runNotificationAction(
      () =>
        Notifications.scheduleNotificationAsync({
          content: {
            title: "Pengingat film",
            body: "Notifikasi terjadwal 5 detik yang lalu sudah tiba.",
            sound: "default",
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 5,
          },
        }),
      "Pengingat dijadwalkan untuk 5 detik lagi.",
      "Pengingat 5 detik"
    );

  const scheduleDailyNotification = () =>
    runNotificationAction(
      () =>
        Notifications.scheduleNotificationAsync({
          content: {
            title: "Rekomendasi film harian 🍿",
            body: "Saatnya menemukan film seru untuk ditonton hari ini.",
            sound: "default",
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: 20,
            minute: 40,
          },
        }),
      "Pengingat harian dijadwalkan setiap pukul 14.50.",
      "Pengingat harian pukul 14.50"
    );

  // Modul 6 (penerima & perutean): notifikasi lokal yang membawa payload `data`.
  // Ketuk notifikasinya (saat app di foreground/background/ditutup) -> NotificationRouter memindahkan layar.
  const scheduleRoutingTest = (data: Record<string, unknown>, label: string) =>
    runNotificationAction(
      () =>
        Notifications.scheduleNotificationAsync({
          content: {
            title: "Uji perutean 🎯",
            body: `Ketuk untuk membuka: ${label}`,
            data,
            sound: "default",
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 5,
          },
        }),
      `Notifikasi uji (${label}) tiba 5 detik lagi. Tutup/background-kan app lalu ketuk notifikasinya.`
    );

  const cancelScheduledNotification = async () => {
    if (!scheduledId || busy) return;
    setBusy(true);
    setMessage(null);
    try {
      await Notifications.cancelScheduledNotificationAsync(scheduledId);
      setScheduledId(null);
      setScheduledLabel(null);
      setMessage("Pengingat terjadwal berhasil dibatalkan.");
    } catch {
      setMessage("Pengingat gagal dibatalkan. Coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  const handleRegisterPush = async () => {
    if (pushBusy) return;
    setPushBusy(true);
    setMessage(null);
    try {
      setPushToken(await registerForPushNotifications());
      setMessage("Token push berhasil didaftarkan.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Pendaftaran token gagal.");
    } finally {
      setPushBusy(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Kembali"
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Notifikasi</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.intro}>
          Kelola pengingat film dan daftarkan perangkat untuk menerima push notification.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <Ionicons name="notifications-outline" size={22} color="#E50914" />
            <Text style={styles.cardTitle}>Lokal & terjadwal</Text>
          </View>
          <Text style={styles.description}>
            Notifikasi lokal dibuat langsung oleh aplikasi. Pengingat terjadwal tetap dapat
            muncul saat aplikasi tidak sedang dibuka.
          </Text>

          <ActionButton
            label="Kirim sekarang"
            icon="flash-outline"
            onPress={showInstantNotification}
            disabled={busy}
          />
          <ActionButton
            label="Jadwalkan 5 detik lagi"
            icon="time-outline"
            onPress={scheduleFiveSecondNotification}
            disabled={busy}
            secondary
          />
          <ActionButton
            label="Jadwalkan pengingat harian"
            icon="calendar-outline"
            onPress={scheduleDailyNotification}
            disabled={busy}
            secondary
          />

          <Pressable
            style={[styles.cancelButton, (!scheduledId || busy) && styles.disabled]}
            onPress={cancelScheduledNotification}
            disabled={!scheduledId || busy}
            accessibilityRole="button"
            accessibilityState={{ disabled: !scheduledId || busy }}
          >
            <Ionicons name="close-circle-outline" size={19} color="#FF8B8B" />
            <Text style={styles.cancelText}>Batalkan pengingat terakhir</Text>
          </Pressable>
          {scheduledLabel && <Text style={styles.meta}>Terakhir dijadwalkan: {scheduledLabel}</Text>}
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <Ionicons name="navigate-outline" size={22} color="#E50914" />
            <Text style={styles.cardTitle}>Uji perutean notifikasi</Text>
          </View>
          <Text style={styles.description}>
            Kirim notifikasi lokal berisi payload data. Saat diketuk, aplikasi membuka layar
            tujuan sesuai isi data.
          </Text>
          <ActionButton
            label="Buka detail film pertama"
            icon="film-outline"
            onPress={() => {
              // Layar detail mencari film di daftar yang sudah dimuat, jadi pakai id film yang benar-benar ada.
              const first = allMovies[0];
              if (!first) {
                setMessage("Daftar film belum termuat. Buka tab Beranda dulu, lalu coba lagi.");
                return;
              }
              scheduleRoutingTest({ movieId: first.id }, `detail film "${first.title}"`);
            }}
            disabled={busy}
            secondary
          />
          <ActionButton
            label="Buka tab Favorit"
            icon="heart-outline"
            onPress={() => scheduleRoutingTest({ screen: "favorites" }, "tab Favorit")}
            disabled={busy}
            secondary
          />
          <ActionButton
            label="Buka tab Baru"
            icon="star-outline"
            onPress={() => scheduleRoutingTest({ screen: "tabbaru" }, "tab Baru")}
            disabled={busy}
            secondary
          />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <Ionicons name="cloud-download-outline" size={22} color="#E50914" />
            <Text style={styles.cardTitle}>Pendaftaran token push</Text>
          </View>
          <Text style={styles.description}>
            Minta izin notifikasi, siapkan channel Android, lalu ambil Expo Push Token perangkat.
          </Text>
          <ActionButton
            label={pushBusy ? "Mendaftarkan…" : "Daftarkan token push"}
            icon="radio-outline"
            onPress={handleRegisterPush}
            disabled={pushBusy}
          />
          {pushBusy && <ActivityIndicator color="#E50914" style={styles.loader} />}
          {pushToken && (
            <View style={styles.tokenBox}>
              <Text style={styles.tokenLabel}>Expo Push Token · tekan lama untuk menyalin</Text>
              <Text selectable style={styles.token}>
                {pushToken}
              </Text>
            </View>
          )}
          <Text style={styles.note}>
            Push jarak jauh diuji pada perangkat fisik. Android membutuhkan development build;
            Expo Go hanya mendukung notifikasi lokal.
          </Text>
        </View>

        {message && <Text accessibilityRole="alert" style={styles.message}>{message}</Text>}
      </ScrollView>
    </View>
  );
}

function ActionButton({
  label,
  icon,
  onPress,
  disabled,
  secondary = false,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  disabled: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.actionButton,
        secondary && styles.secondaryButton,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Ionicons name={icon} size={19} color={secondary ? "#F5F5F7" : "#fff"} />
      <Text style={[styles.actionText, secondary && styles.secondaryText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0f0f14" },
  header: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#24242e",
  },
  backButton: { padding: 8, marginRight: 8 },
  title: { color: "#fff", fontSize: 20, fontWeight: "700" },
  content: { padding: 20, paddingBottom: 40, gap: 16 },
  intro: { color: "#b4b4c0", fontSize: 14, lineHeight: 21 },
  card: {
    backgroundColor: "#1a1a24",
    borderColor: "#2a2a38",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 11,
  },
  cardHeading: { flexDirection: "row", alignItems: "center", gap: 9 },
  cardTitle: { color: "#fff", fontSize: 17, fontWeight: "700" },
  description: { color: "#aaaab6", fontSize: 13, lineHeight: 19, marginBottom: 2 },
  actionButton: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 11,
    paddingHorizontal: 12,
    backgroundColor: "#E50914",
  },
  secondaryButton: { backgroundColor: "#292934", borderWidth: 1, borderColor: "#393946" },
  actionText: { color: "#fff", fontSize: 14, fontWeight: "700", textAlign: "center" },
  secondaryText: { color: "#f5f5f7" },
  cancelButton: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 10,
    borderColor: "#513339",
    borderWidth: 1,
    marginTop: 2,
  },
  cancelText: { color: "#FF8B8B", fontSize: 13, fontWeight: "600" },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.75 },
  meta: { color: "#9292a0", fontSize: 12 },
  tokenBox: { backgroundColor: "#111118", borderRadius: 10, padding: 12, gap: 7 },
  tokenLabel: { color: "#aaaab6", fontSize: 11 },
  token: { color: "#e7e7ed", fontSize: 12, lineHeight: 18 },
  note: { color: "#9696a3", fontSize: 12, lineHeight: 18, marginTop: 2 },
  loader: { marginVertical: 4 },
  message: { color: "#fff", backgroundColor: "#292934", borderRadius: 10, padding: 12, lineHeight: 19 },
});