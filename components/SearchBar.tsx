import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import AppIcon from "./AppIcon";
import { searchStyles } from "../styles/searchStyle";
import { COLORS } from "../styles/theme";

const SEARCH = { muted: COLORS.muted };

interface SearchBarProps  {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

// Kotak pencarian: ikon kaca pembesar, input, dan tombol hapus (muncul saat ada teks).
// Saat difokuskan, garis tepinya memutih sebagai penanda.
export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Cari judul, genre, tahun...",
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[searchStyles.wrap, focused && searchStyles.wrapFocused]}>
      <AppIcon name="magnify" size={20} color={focused ? COLORS.text : SEARCH.muted} />

      <TextInput
        style={searchStyles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={SEARCH.muted}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel="Cari film"
      />

      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText("")}
          style={searchStyles.clear}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
        >
          <AppIcon name="close" size={18} color={SEARCH.muted} />
        </Pressable>
      )}
    </View>
  );
}

// Tampilan saat hasil pencarian kosong (dipakai di ListEmptyComponent)
export function SearchEmpty() {
  return (
    <View style={searchStyles.empty}>
      <AppIcon name="movie-off-outline" size={48} color={SEARCH.muted} />
      <Text style={searchStyles.emptyTitle}>Film tidak ditemukan</Text>
      <Text style={searchStyles.emptyText}>
        Coba ubah kata kunci pencarian atau pilih genre lain.
      </Text>
    </View>
  );
}