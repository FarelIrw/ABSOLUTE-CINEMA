import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { COLORS, RADIUS, SPACE, TYPE } from "../styles/theme";
import { Avatar } from "./AccountUI";
import { HeaderIconButton } from "./ScreenHeader";

// Sapaan sesuai jam perangkat
function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

// Header Beranda: foto profil + sapaan + nama di kiri, tombol notifikasi di kanan.
// Foto/nama diketuk -> membuka tab Profil. Tombol lonceng -> membuka riwayat notifikasi.
export default function HomeHeader() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const name = user?.callsign ?? "Pecinta Film";

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + SPACE.md }]}>
      <Pressable
        style={({ pressed }) => [styles.profile, pressed && styles.pressed]}
        onPress={() => router.navigate("/profile")}
        accessibilityRole="button"
        accessibilityLabel="Buka profil"
      >
        <View style={styles.ring}>
          <Avatar uri={user?.avatarUrl} name={name} size={46} />
        </View>
        <View style={styles.texts}>
          <Text style={styles.greeting} numberOfLines={1}>
            {greeting()} 👋
          </Text>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
        </View>
      </Pressable>

      <HeaderIconButton
        icon="bell-outline"
        label="Buka notifikasi"
        onPress={() => router.push("/inbox")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACE.md,
    paddingBottom: SPACE.lg,
    paddingHorizontal: SPACE.xl,
    backgroundColor: COLORS.bg,
  },
  profile: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.md,
  },
  // Cincin merah tipis di sekeliling foto
  ring: {
    padding: 2,
    borderRadius: RADIUS.pill,
    borderWidth: 2,
    borderColor: COLORS.brand,
  },
  texts: { flex: 1 },
  greeting: { ...TYPE.bodySm, color: COLORS.muted },
  name: { ...TYPE.titleLg, color: COLORS.text },
  pressed: { opacity: 0.7 },
});
