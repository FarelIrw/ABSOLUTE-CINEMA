import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import * as Location from "expo-location";
import { useAuth } from "../../context/AuthContext";
import { AUTH, authStyles } from "../../styles/authStyles";
import { exploreStyles } from "../../styles/exploreStyles";

// Tab profile (route "/profile"): menampilkan akun yang sedang masuk + tombol keluar.
// Layar ini hanya bisa dibuka setelah login (dijaga di app/_layout.tsx).
export default function Screen() {
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleGetLocation = async () => {
    if (loadingLocation) return;

    setLoadingLocation(true);
    setLocationError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocationError("Izin lokasi ditolak. Aktifkan izin lokasi untuk mencoba lagi.");
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(currentLocation);
    } catch {
      setLocationError("Lokasi tidak dapat diambil. Pastikan layanan lokasi perangkat aktif.");
    } finally {
      setLoadingLocation(false);
    }
  };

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
      <View style={exploreStyles.header}>
        <Text style={exploreStyles.title}>Profil</Text>
      </View>

      <ScrollView contentContainerStyle={authStyles.profileBody}>
        {user && (
          <View style={authStyles.card}>
            <Ionicons
              name="person-circle-outline"
              size={72}
              color={AUTH.muted}
              style={authStyles.avatar}
            />
            <Text style={authStyles.profileName}>{user.callsign}</Text>
            <Text style={authStyles.profileEmail}>{user.email}</Text>

            <Pressable
              style={[
                authStyles.button,
                authStyles.buttonOutline,
                signingOut && authStyles.buttonDisabled,
              ]}
              onPress={handleSignOut}
              disabled={signingOut}
              accessibilityRole="button"
              accessibilityState={{ disabled: signingOut, busy: signingOut }}
            >
              {signingOut ? (
                <ActivityIndicator color={AUTH.text} />
              ) : (
                <Text style={[authStyles.buttonText, authStyles.buttonOutlineText]}>
                  Keluar
                </Text>
              )}
            </Pressable>
          </View>
        )}

        <View style={authStyles.card}>
          <View style={authStyles.locationHeading}>
            <Ionicons name="notifications-outline" size={22} color={AUTH.text} />
            <Text style={authStyles.locationTitle}>Pusat notifikasi</Text>
          </View>
          <Text style={authStyles.locationDescription}>
            Buat pengingat lokal dan terjadwal, atau daftarkan token push perangkat.
          </Text>
          <Pressable
            style={authStyles.button}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
          >
            <Text style={authStyles.buttonText}>Kelola Notifikasi</Text>
          </Pressable>
        </View>

        <View style={[authStyles.card, authStyles.locationCard]}>
          <View style={authStyles.locationHeading}>
            <Ionicons name="location-outline" size={22} color={AUTH.text} />
            <Text style={authStyles.locationTitle}>Lokasi perangkat</Text>
          </View>
          <Text style={authStyles.locationDescription}>
            Tampilkan koordinat lokasi saat ini. Izin hanya diminta saat tombol ditekan.
          </Text>

          <Pressable
            style={[
              authStyles.button,
              loadingLocation && authStyles.buttonDisabled,
            ]}
            onPress={handleGetLocation}
            disabled={loadingLocation}
            accessibilityRole="button"
            accessibilityState={{ disabled: loadingLocation, busy: loadingLocation }}
          >
            {loadingLocation ? (
              <ActivityIndicator color="#000000" />
            ) : (
              <Text style={authStyles.buttonText}>
                {location ? "Perbarui Lokasi" : "Lihat Lokasi Saya"}
              </Text>
            )}
          </Pressable>

          {location && (
            <View style={authStyles.locationResult}>
              <Text style={authStyles.locationValue}>
                Latitude: {location.coords.latitude.toFixed(6)}
              </Text>
              <Text style={authStyles.locationValue}>
                Longitude: {location.coords.longitude.toFixed(6)}
              </Text>
              {location.coords.accuracy != null && (
                <Text style={authStyles.locationMeta}>
                  Akurasi sekitar {Math.round(location.coords.accuracy)} meter
                </Text>
              )}
            </View>
          )}

          {locationError && (
            <Text accessibilityRole="alert" style={authStyles.locationError}>
              {locationError}
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
