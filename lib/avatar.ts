import * as ImagePicker from "expo-image-picker";
import { supabase } from "./supabase";

const BUCKET = "avatars";

// Hapus semua foto di folder user, kecuali file "keep"
export async function removeAvatars(userId: string, keep?: string): Promise<void> {
  const { data, error } = await supabase.storage.from(BUCKET).list(userId);
  if (error) throw error;
  const paths = data.map((f) => `${userId}/${f.name}`).filter((p) => p !== keep);
  if (paths.length) {
    const { error: removeError } = await supabase.storage.from(BUCKET).remove(paths);
    if (removeError) throw removeError;
  }
}

// Pilih foto dari galeri, unggah, lalu simpan URL-nya di akun. false = dibatalkan.
export async function changeAvatar(userId: string): Promise<boolean> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true, // potong jadi persegi
    aspect: [1, 1],
    quality: 0.5,
  });
  if (result.canceled) return false;

  const asset = result.assets[0];
  const type = asset.mimeType ?? "image/jpeg";
  const extension = type.split("/")[1];
  const body = await (await fetch(asset.uri)).arrayBuffer();
  // Nama baru setiap unggah, supaya foto lama tidak tersisa di cache
  const path = `${userId}/avatar-${Date.now()}.${extension}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, body, { contentType: type });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  const { error: updateError } = await supabase.auth.updateUser({
    data: { avatar_url: data.publicUrl },
  });
  if (updateError) throw updateError;

  await removeAvatars(userId, path).catch(() => {}); // gagal bersih-bersih tidak masalah
  return true;
}

// Hapus foto profil: file di Storage dihapus, lalu avatar_url dikosongkan
// sehingga tampilan kembali ke inisial nama.
export async function removeAvatar(userId: string): Promise<void> {
  await removeAvatars(userId);
  const { error } = await supabase.auth.updateUser({ data: { avatar_url: null } });
  if (error) throw error;
}
