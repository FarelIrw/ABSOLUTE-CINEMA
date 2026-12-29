import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, Text, View } from "react-native";
import { Avatar, MenuRow } from "../../components/AccountUI";
import AppIcon from "../../components/AppIcon";
import ScreenHeader from "../../components/ScreenHeader";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { ACCENT, accountStyles as s } from "../../styles/accountStyles";
import { COLORS, NAV_CLEARANCE, SPACE } from "../../styles/theme";

// Tab profil (route "/profile")
export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const userId = user?.id;
  const [signingOut, setSigningOut] = useState(false);
  const [favorites, setFavorites] = useState<number | null>(null);
  const [watched, setWatched] = useState<number | null>(null);

  // Hitung ulang jumlah favorit setiap tab ini dibuka
  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      supabase
        .from("favorites")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .then(({ count }) => setFavorites(count));
      supabase
        .from("watch_history")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .then(({ count }) => setWatched(count));
    }, [userId])
  );

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <View style={s.screen}>
      <ScreenHeader title="Profil" />
      {user && (
        <ScrollView contentContainerStyle={[s.content, { paddingBottom: NAV_CLEARANCE }]}>
          <Pressable
            style={({ pressed }) => [s.card, s.userCard, pressed && s.pressed]}
            onPress={() => router.push("/account")}
            accessibilityRole="button"
            accessibilityLabel="Detail akun"
          >
            <Avatar uri={user.avatarUrl} name={user.callsign} size={64} />
            <View style={s.flex}>
              <Text style={s.name} numberOfLines={1}>{user.callsign}</Text>
              <Text style={s.label} numberOfLines={1}>{user.email}</Text>
            </View>
            <AppIcon name="chevron-right" size={20} color={COLORS.muted} />
          </Pressable>

          <Text style={s.heading}>Aktivitas Saya</Text>
          <View style={{ flexDirection: "row", gap: SPACE.md }}>
            <View style={[s.card, s.stat, s.flex]}>
              <AppIcon name="heart-outline" size={26} color={COLORS.brand} />
              <Text style={s.name}>{favorites ?? "-"}</Text>
              <Text style={s.label}>Favorit</Text>
            </View>
            <View style={[s.card, s.stat, s.flex]}>
              <AppIcon name="history" size={26} color={ACCENT} />
              <Text style={s.name}>{watched ?? "-"}</Text>
              <Text style={s.label}>Riwayat</Text>
            </View>
          </View>

          <View style={s.card}>
            <MenuRow first icon="heart-outline" label="Film Favorit" onPress={() => router.navigate("/favorites")} />
            <MenuRow icon="history" label="Riwayat Tontonan" onPress={() => router.push("/history")} />
            <MenuRow
              icon="information-outline"
              label="Bantuan & Tentang"
              onPress={() =>
                Alert.alert("Absolute Cinema", "Aplikasi untuk menonton trailer dan menyimpan film favorit.")
              }
            />
          </View>

          <Pressable
            style={({ pressed }) => [s.outline, pressed && s.pressed]}
            onPress={handleSignOut}
            disabled={signingOut}
            accessibilityRole="button"
          >
            {signingOut ? (
              <ActivityIndicator color={COLORS.text} />
            ) : (
              <>
                <AppIcon name="logout" size={20} color={COLORS.red} />
                <Text style={s.dangerText}>Keluar</Text>
              </>
            )}
          </Pressable>
        </ScrollView>
      )}
    </View>
  );
}
