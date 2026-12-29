import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

// Ikon aplikasi. Dipilih dari set Material (bentuknya paling mirip Material Symbols
// yang dipakai di desain). "workspace-premium" (medali berbintang) hanya ada di MaterialIcons.
export type AppIconName = keyof typeof MaterialCommunityIcons.glyphMap | "workspace-premium";

interface AppIconProps {
  name: AppIconName;
  size: number;
  color: string;
}

// lineHeight = size mengunci tinggi ikon sama dengan ukurannya, supaya tinggi baris
// (navbar, daftar fitur, meta) identik di iOS, Android, dan web.
export default function AppIcon({ name, size, color }: AppIconProps) {
  const style = { lineHeight: size };
  if (name === "workspace-premium") {
    return <MaterialIcons name="workspace-premium" size={size} color={color} style={style} />;
  }
  return <MaterialCommunityIcons name={name} size={size} color={color} style={style} />;
}
