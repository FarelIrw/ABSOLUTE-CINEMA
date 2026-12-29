import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import AppIcon from "../../components/AppIcon";
import ScreenHeader from "../../components/ScreenHeader";
import { useAuth } from "../../context/AuthContext";
import { AUTH, authStyles } from "../../styles/authStyles";
import { COLORS } from "../../styles/theme";
import { exploreStyles } from "../../styles/exploreStyles";

// Tab profile (route "/profile"): menampilkan akun yang sedang masuk + tombol keluar.
// Layar ini hanya bisa dibuka setelah login (dijaga di app/_layout.tsx).
export default function Screen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (signingOut) return; // cegah klik ganda
    setSigningOut(true);
    try {
      await signOut();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <View style={exploreStyles.container}>
      <ScreenHeader title="Profil" />

      <ScrollView contentContainerStyle={authStyles.profileBody} showsVerticalScrollIndicator={false}>
        {user && (
          <>
            {/* Kartu akun: inisial + nama + email */}
            <View style={authStyles.profileCard}>
              <View style={authStyles.avatar}>
                <Text style={authStyles.avatarText}>
                  {user.callsign.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={authStyles.profileInfo}>
                <Text style={authStyles.profileName} numberOfLines={1}>
                  {user.callsign}
                </Text>
                <Text style={authStyles.profileEmail} numberOfLines={1}>
                  {user.email}
                </Text>
              </View>
            </View>

            {/* Kartu menu: pintasan ke Favorit & Notifikasi */}
            <View style={authStyles.menuCard}>
              <Pressable
                style={({ pressed }) => [authStyles.menuRow, pressed && { opacity: 0.7 }]}
                onPress={() => router.navigate("/favorites")}
                accessibilityRole="button"
                accessibilityLabel="Film Favorit"
              >
                <AppIcon name="heart-outline" size={22} color={AUTH.text} />
                <Text style={authStyles.menuText}>Film Favorit</Text>
                <AppIcon name="chevron-right" size={20} color={AUTH.muted} />
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  authStyles.menuRow,
                  authStyles.menuRowDivider,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => router.push("/notifications")}
                accessibilityRole="button"
                accessibilityLabel="Notifikasi"
              >
                <AppIcon name="bell-outline" size={22} color={AUTH.text} />
                <Text style={authStyles.menuText}>Notifikasi</Text>
                <AppIcon name="chevron-right" size={20} color={AUTH.muted} />
              </Pressable>
            </View>

            {/* Tombol Keluar */}
            <Pressable
              style={({ pressed }) => [
                authStyles.signOutButton,
                (signingOut || pressed) && { opacity: signingOut ? 0.6 : 0.7 },
              ]}
              onPress={handleSignOut}
              disabled={signingOut}
              accessibilityRole="button"
              accessibilityState={{ disabled: signingOut, busy: signingOut }}
            >
              {signingOut ? (
                <ActivityIndicator color={AUTH.text} />
              ) : (
                <>
                  <AppIcon name="logout" size={20} color={COLORS.red} />
                  <Text style={authStyles.signOutText}>Keluar</Text>
                </>
              )}
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
}