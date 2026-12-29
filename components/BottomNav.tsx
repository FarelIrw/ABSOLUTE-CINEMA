import { Href, useRouter, usePathname } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NAV, navStyles } from "../styles/navStyles";
import AppIcon, { AppIconName } from "./AppIcon";

export type TabKey = "home" | "explore" | "favorites" | "profile" | "subscription";

interface Tab {
  key: TabKey;
  label: string;
  icon: AppIconName; // ikon outline (tidak aktif)
  iconActive: AppIconName; // ikon solid (aktif)
  href: Href; // alamat route tujuan (sesuai nama file di folder app/)
};

// Ubah isi navbar di sini: tambah/hapus/ganti tab cukup lewat array ini
export const tabs: Tab[] = [
  { key: "home", label: "Beranda", icon: "home-outline", iconActive: "home", href: "/" },
  { key: "explore", label: "Jelajah", icon: "compass-outline", iconActive: "compass", href: "/explore" },
  { key: "favorites", label: "Favorit", icon: "heart-outline", iconActive: "heart", href: "/favorites" },
  { key: "profile", label: "Profil", icon: "account-outline", iconActive: "account", href: "/profile" },
];

// Tab aktif dibaca dari URL (usePathname), perpindahan tab dengan router.navigate()
export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname(); // "/", "/explore", "/favorites", ...
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[navStyles.wrap, { paddingBottom: Math.max(insets.bottom, 12) }]}
      pointerEvents="box-none"
    >
      <View style={navStyles.bar} accessibilityRole="tablist">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                // Menekan tab yang sedang aktif tidak perlu navigasi ulang
                if (!isActive) router.navigate(tab.href);
              }}
              // feedback press: meredup (tanpa transform, supaya teks tidak terpotong)
              style={({ pressed }) => [
                navStyles.item,
                isActive && navStyles.itemActive,
                pressed && { opacity: 0.6 },
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={tab.label}
            >
              <AppIcon
                name={isActive ? tab.iconActive : tab.icon}
                size={22}
                color={isActive ? NAV.active : NAV.muted}
              />
              <Text
                style={[navStyles.label, isActive && navStyles.labelActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// Tampilan sementara untuk tab yang belum dibuat isinya
export function ComingSoon({ title, icon }: { title: string; icon: Tab["icon"] }) {
  return (
    <View style={navStyles.placeholder}>
      <AppIcon name={icon} size={56} color={NAV.muted} />
      <Text style={navStyles.placeholderTitle}>{title}</Text>
      <Text style={navStyles.placeholderText}>
        Halaman ini sedang disiapkan dan segera hadir.
      </Text>
    </View>
  );
}