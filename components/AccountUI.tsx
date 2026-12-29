import { useRouter } from "expo-router";
import { ReactNode, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { accountStyles as s } from "../styles/accountStyles";
import { COLORS } from "../styles/theme";
import AppIcon from "./AppIcon";

type IconName = Parameters<typeof AppIcon>[0]["name"];

// Kerangka layar: tombol kembali + judul + isi yang bisa digulir
export function Screen({ title, children }: { title: string; children: ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView behavior="padding" style={[s.screen, { paddingTop: insets.top }]}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Kembali">
          <AppIcon name="arrow-left" size={24} color={COLORS.text} />
        </Pressable>
        <Text style={s.topTitle}>{title}</Text>
      </View>
      <ScrollView
        contentContainerStyle={[s.content, { paddingBottom: insets.bottom + 40 }]}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Foto profil; bila belum ada, tampil huruf awal nama
export function Avatar({ uri, name, size }: { uri?: string | null; name: string; size: number }) {
  return (
    <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image source={{ uri }} style={{ width: size, height: size }} />
      ) : (
        <Text style={[s.avatarLetter, { fontSize: size * 0.4 }]}>{name.charAt(0).toUpperCase()}</Text>
      )}
    </View>
  );
}

export function MenuRow({
  icon,
  label,
  onPress,
  first,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  first?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [s.row, !first && s.divider, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <AppIcon name={icon} size={22} color={COLORS.brand} />
      <Text style={[s.rowText, s.flex]}>{label}</Text>
      <AppIcon name="chevron-right" size={20} color={COLORS.muted} />
    </Pressable>
  );
}

export function Field({
  label,
  icon,
  secure,
  ...props
}: TextInputProps & { label: string; icon: IconName; secure?: boolean }) {
  const [visible, setVisible] = useState(false);
  return (
    <View>
      <Text style={s.rowText}>{label}</Text>
      <View style={[s.inputBox, props.editable === false && s.pressed]}>
        <AppIcon name={icon} size={20} color={COLORS.muted} />
        <TextInput
          style={s.input}
          placeholderTextColor={COLORS.muted}
          secureTextEntry={secure && !visible}
          autoCapitalize={secure ? "none" : props.autoCapitalize}
          accessibilityLabel={label}
          {...props}
        />
        {secure && (
          <Pressable
            onPress={() => setVisible((v) => !v)}
            hitSlop={12}
            accessibilityLabel={visible ? "Sembunyikan password" : "Tampilkan password"}
          >
            <AppIcon name={visible ? "eye-outline" : "eye-off-outline"} size={20} color={COLORS.muted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
