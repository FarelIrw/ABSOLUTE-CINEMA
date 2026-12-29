import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Field, Screen } from "../../components/AccountUI";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { accountStyles as s } from "../../styles/accountStyles";
import { COLORS } from "../../styles/theme";

export default function ChangePassword() {
  const { user } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  if (!user) return null;

  const fail = (text: string) => setResult({ ok: false, text });

  const save = async () => {
    setResult(null);
    if (!oldPassword) return fail("Isi password lama.");
    if (newPassword.length < 8 || !/[a-zA-Z]/.test(newPassword) || !/\d/.test(newPassword)) {
      return fail("Password baru minimal 8 karakter, berisi huruf dan angka.");
    }
    if (newPassword !== confirm) return fail("Konfirmasi password tidak sama.");

    setSaving(true);
    try {
      // Pastikan password lama benar
      const check = await supabase.auth.signInWithPassword({ email: user.email, password: oldPassword });
      if (check.error) {
        return fail(
          check.error.code === "invalid_credentials"
            ? "Password lama salah."
            : "Tidak dapat memeriksa password. Coba lagi."
        );
      }
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        return fail(
          error.code === "same_password"
            ? "Password baru harus berbeda dari password lama."
            : "Password gagal diganti. Coba lagi."
        );
      }
      setOldPassword("");
      setNewPassword("");
      setConfirm("");
      setResult({ ok: true, text: "Password berhasil diganti." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen title="Ubah Password">
      <Text style={s.muted}>Masukkan password lama dan password baru untuk memperbarui kata sandi akunmu.</Text>
      <Field label="Password Lama" icon="lock-outline" secure value={oldPassword} onChangeText={setOldPassword} placeholder="Masukkan password lama" />
      <Field label="Password Baru" icon="lock-outline" secure value={newPassword} onChangeText={setNewPassword} placeholder="Masukkan password baru" />
      <View style={[s.card, s.row]}>
        <Text style={s.label}>
          Ketentuan password:{"\n"}• Minimal 8 karakter{"\n"}• Mengandung huruf dan angka{"\n"}• Disarankan memakai simbol (@, #, !)
        </Text>
      </View>
      <Field label="Konfirmasi Password Baru" icon="lock-outline" secure value={confirm} onChangeText={setConfirm} placeholder="Ulangi password baru" />
      {result && <Text style={[s.message, result.ok && s.success]}>{result.text}</Text>}
      <Pressable style={s.primary} onPress={save} disabled={saving} accessibilityRole="button">
        {saving ? <ActivityIndicator color={COLORS.text} /> : <Text style={s.primaryText}>Simpan Password</Text>}
      </Pressable>
    </Screen>
  );
}
