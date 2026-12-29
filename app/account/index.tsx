import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";
import { Avatar, MenuRow, Screen } from "../../components/AccountUI";
import AppIcon from "../../components/AppIcon";
import { useAuth } from "../../context/AuthContext";
import { removeAvatars } from "../../lib/avatar";
import { supabase } from "../../lib/supabase";
import { accountStyles as s } from "../../styles/accountStyles";
import { COLORS } from "../../styles/theme";

export default function AccountDetail() {
  const router = useRouter();
  const { user } = useAuth();
  const [deleting, setDeleting] = useState(false);
  if (!user) return null;

  const joined = new Date(user.createdAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const deleteAccount = async () => {
    setDeleting(true);
    try {
      await removeAvatars(user.id);
      const { error } = await supabase.rpc("delete_own_account");
      if (error) throw error;
      await supabase.auth.signOut({ scope: "local" }); // AuthGate pindah ke layar masuk
    } catch {
      setDeleting(false);
      Alert.alert("Gagal", "Akun belum terhapus. Periksa koneksi lalu coba lagi.");
    }
  };

  const confirmDelete = () =>
    Alert.alert("Hapus akun?", "Akun dan daftar favoritmu akan dihapus permanen.", [
      { text: "Batal", style: "cancel" },
      { text: "Hapus", style: "destructive", onPress: deleteAccount },
    ]);

  const info = [
    { icon: "account-outline", label: "Nama Lengkap", value: user.callsign },
    { icon: "email-outline", label: "Email", value: user.email },
    { icon: "calendar-blank-outline", label: "Tanggal Bergabung", value: joined },
  ] as const;

  return (
    <Screen title="Detail Akun">
      <View style={s.center}>
        <Pressable onPress={() => router.push("/account/edit")} accessibilityLabel="Ubah foto profil">
          <Avatar uri={user.avatarUrl} name={user.callsign} size={108} />
          <View style={s.camera}>
            <AppIcon name="camera-outline" size={20} color={COLORS.text} />
          </View>
        </Pressable>
        <Text style={s.name}>{user.callsign}</Text>
        <Text style={s.muted}>{user.email}</Text>
        <Text style={s.badge}>✓ Akun Aktif</Text>
      </View>

      <Text style={s.heading}>Informasi Pribadi</Text>
      <View style={s.card}>
        {info.map((item, i) => (
          <View key={item.label} style={[s.row, i > 0 && s.divider]}>
            <AppIcon name={item.icon} size={22} color={COLORS.text} />
            <View style={s.flex}>
              <Text style={s.label}>{item.label}</Text>
              <Text style={s.rowText}>{item.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <Text style={s.heading}>Pengaturan Akun</Text>
      <View style={s.card}>
        <MenuRow first icon="pencil-outline" label="Edit Profil" onPress={() => router.push("/account/edit")} />
        <MenuRow icon="lock-outline" label="Ubah Password" onPress={() => router.push("/account/password")} />
        <MenuRow icon="shield-check-outline" label="Keamanan Akun" onPress={() => router.push("/account/security")} />
      </View>

      <Pressable style={s.outline} onPress={confirmDelete} disabled={deleting} accessibilityRole="button">
        {deleting ? (
          <ActivityIndicator color={COLORS.red} />
        ) : (
          <>
            <AppIcon name="trash-can-outline" size={20} color={COLORS.red} />
            <Text style={s.dangerText}>Hapus Akun</Text>
          </>
        )}
      </Pressable>
    </Screen>
  );
}
