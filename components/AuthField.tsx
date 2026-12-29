import { Ionicons } from "@expo/vector-icons";
import { Ref, useState } from "react";
import { Pressable, Text, TextInput, TextInputInstance, TextInputProps, View } from "react-native";
import { AUTH, authStyles } from "../styles/authStyles";

interface AuthFieldProps extends TextInputProps {
  label: string;
  error?: string | null;
  hint?: string; // petunjuk di bawah kolom (disembunyikan saat ada error)
  isPassword?: boolean; // true: teks disembunyikan + tombol mata
  inputRef?: Ref<TextInputInstance>; // untuk pindah fokus ke kolom berikutnya
}

// Satu kolom isian form auth: label, input, dan pesan error di bawahnya.
// Props TextInput lain (keyboardType, autoCapitalize, dll.) diteruskan apa adanya.
export default function AuthField({
  label,
  error,
  hint,
  isPassword = false,
  inputRef,
  onFocus,
  onBlur,
  ...inputProps
}: AuthFieldProps) {
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);

  return (
    <View style={authStyles.field}>
      <Text style={authStyles.label}>{label}</Text>
      <View
        style={[
          authStyles.inputWrap,
          focused && authStyles.inputWrapFocused,
          error ? authStyles.inputWrapError : null,
        ]}
      >
        <TextInput
          ref={inputRef}
          style={authStyles.input}
          placeholderTextColor={AUTH.muted}
          secureTextEntry={isPassword && hidden}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />
        {isPassword && (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            style={authStyles.eyeButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Tampilkan kata sandi" : "Sembunyikan kata sandi"}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={AUTH.muted}
              style={{ lineHeight: 20 }}
            />
          </Pressable>
        )}
      </View>
      {error ? (
        <Text style={authStyles.fieldError} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : hint ? (
        <Text style={authStyles.fieldHint}>{hint}</Text>
      ) : null}
    </View>
  );
}