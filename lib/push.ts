import { isRunningInExpoGo } from "expo";
import Constants from "expo-constants";
import * as Device from "expo-device";
import { AndroidImportance } from "expo-notifications";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { supabase } from "./supabase";

let savedToken: string | null = null;

// Ambil Expo Push Token perangkat ini dan simpan ke Supabase (user harus sudah login)
export async function registerPushToken(): Promise<void> {
  // Web, emulator, dan Expo Go Android tidak bisa menerima push
  if (Platform.OS === "web" || !Device.isDevice) return;
  if (Platform.OS === "android" && isRunningInExpoGo()) return;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("cinema-reminders", {
      name: "Pengingat film",
      importance: AndroidImportance.MAX,
    });
  }

  let { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    ({ status } = await Notifications.requestPermissionsAsync());
  }
  if (status !== "granted") return;

  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });

  const { error } = await supabase.rpc("register_push_token", { p_token: token });
  if (error) throw error;
  savedToken = token;
}

// Dipanggil sebelum logout agar perangkat ini tidak lagi menerima notifikasi akun tersebut
export async function removePushToken(): Promise<void> {
  if (!savedToken) return;
  await supabase.from("push_tokens").delete().eq("token", savedToken);
  savedToken = null;
}
