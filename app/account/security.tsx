import { Alert, Text, View } from "react-native";
import { MenuRow, Screen } from "../../components/AccountUI";
import { supabase } from "../../lib/supabase";
import { accountStyles as s } from "../../styles/accountStyles";

export default function AccountSecurity() {
  const signOutOthers = async () => {
    const { error } = await supabase.auth.signOut({ scope: "others" });
    Alert.alert(
      error ? "Gagal" : "Berhasil",
      error ? "Coba lagi nanti." : "Sesi di perangkat lain sudah diakhiri."
    );
  };

  const confirm = () =>
    Alert.alert("Keluar dari perangkat lain?", "Perangkat ini tetap login.", [
      { text: "Batal", style: "cancel" },
      { text: "Keluarkan", style: "destructive", onPress: signOutOthers },
    ]);

  return (
    <Screen title="Keamanan Akun">
      <Text style={s.muted}>Kelola keamanan akunmu agar tetap aman dan terlindungi.</Text>
      <View style={s.card}>
        <MenuRow first icon="laptop" label="Keluar dari perangkat lain" onPress={confirm} />
      </View>
    </Screen>
  );
}
