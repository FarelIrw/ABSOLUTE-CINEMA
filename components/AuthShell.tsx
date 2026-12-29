import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import AppIcon from "./AppIcon";
import { AUTH, authStyles } from "../styles/authStyles";

// Kerangka bersama layar Masuk & Daftar: penghindar keyboard, scroll, blok merek,
// lalu kartu form (children). Dipakai supaya kedua layar selalu tampil seragam.
export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView
      style={authStyles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={authStyles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={authStyles.brand}>
          <View style={authStyles.brandIcon}>
            <AppIcon name="movie-outline" size={32} color={AUTH.text} />
          </View>
          <Text style={authStyles.brandName}>Absolute Cinema</Text>
        </View>

        <View style={authStyles.card}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}