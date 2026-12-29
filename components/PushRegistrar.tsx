import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { registerPushToken } from "../lib/push";

// Mendaftarkan token push otomatis setiap ada user yang login. Tidak menggambar apa pun.
export default function PushRegistrar() {
  const { user } = useAuth();
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    registerPushToken().catch((error) => console.warn("[push] gagal daftar:", error.message));
  }, [userId]);

  return null;
}
