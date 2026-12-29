import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Avatar, Field, Screen } from "../../components/AccountUI";
import AppIcon from "../../components/AppIcon";
import { useAuth } from "../../context/AuthContext";
import { validateCallsign } from "../../lib/authValidation";
import { changeAvatar } from "../../lib/avatar";
import { supabase } from "../../lib/supabase";
import { accountStyles as s } from "../../styles/accountStyles";
import { COLORS } from "../../styles/theme";

export default function EditProfile() {
  const router = useRouter();
  const { user } = useAuth();
  const [name, setName] = useState(user?.callsign ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  if (!user) return null;

  const pickPhoto = async () => {
    if (uploading) return;
    setUploading(true);
    setMessage(null);
    try {
      await changeAvatar(user.id);
    } catch (error) {
      console.warn("[avatar]", error);
      setMessage("Foto gagal diunggah. Coba lagi.");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    const callsign = name.trim();
    const invalid = validateCallsign(callsign);
    if (invalid) return setMessage(invalid);

    setSaving(true);
    const { error } = await supabase.auth.updateUser({ data: { callsign } });
    setSaving(false);
    if (error) return setMessage("Perubahan gagal disimpan. Coba lagi.");
    router.back();
  };

  return (
    <Screen title="Edit Profil">
      <View style={s.center}>
        <Pressable onPress={pickPhoto} accessibilityLabel="Ubah foto profil">
          <Avatar uri={user.avatarUrl} name={user.callsign} size={120} />
          <View style={s.camera}>
            {uploading ? (
              <ActivityIndicator size="small" color={COLORS.text} />
            ) : (
              <AppIcon name="camera-outline" size={20} color={COLORS.text} />
            )}
          </View>
        </Pressable>
        <Pressable onPress={pickPhoto}>
          <Text style={s.link}>Ubah Foto Profil</Text>
        </Pressable>
      </View>

      <Field label="Nama Lengkap" icon="account-outline" value={name} onChangeText={setName} maxLength={20} />
      <Field label="Email" icon="email-outline" value={user.email} editable={false} />
      {message && <Text style={s.message}>{message}</Text>}

      <Pressable style={s.primary} onPress={save} disabled={saving} accessibilityRole="button">
        {saving ? <ActivityIndicator color={COLORS.text} /> : <Text style={s.primaryText}>Simpan Perubahan</Text>}
      </Pressable>
    </Screen>
  );
}
