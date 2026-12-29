import { StyleSheet } from "react-native";
import { COLORS, NAV_CLEARANCE, RADIUS, SPACE, TYPE } from "./theme";

// Warna mengikuti tema app (sama dengan navStyles / exploreStyles)
export const AUTH = {
  bg: COLORS.bg,
  surface: COLORS.surface,
  border: COLORS.border,
  muted: COLORS.muted,
  text: COLORS.text,
  error: COLORS.red,
  errorBg: COLORS.redBg,
  onPrimary: COLORS.bg, // teks / spinner di atas tombol putih
};

// External style: dipakai layar app/(auth)/*, components/AuthField.tsx, AuthShell, dan tab Profil
export const authStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: AUTH.bg,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: SPACE.xl,
    paddingVertical: SPACE.xxl,
    width: "100%",
    alignSelf: "center",
  },

  // Blok merek di atas kartu form
  brand: {
    alignItems: "center",
    marginBottom: SPACE.xxl,
  },
  brandIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: AUTH.surface,
    borderWidth: 1,
    borderColor: AUTH.border,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACE.md,
  },
  brandName: {
    ...TYPE.titleLg,
    color: AUTH.text,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    backgroundColor: AUTH.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: AUTH.border,
    padding: SPACE.xl,
  },
  title: {
    ...TYPE.headlineLg,
    color: AUTH.text,
  },
  subtitle: {
    ...TYPE.bodySm,
    color: AUTH.muted,
    marginTop: SPACE.xs,
    marginBottom: SPACE.xl,
  },

  // Satu kolom isian (label + input + petunjuk/pesan error)
  field: {
    marginBottom: SPACE.lg,
  },
  label: {
    ...TYPE.labelSm,
    color: AUTH.muted,
    marginBottom: SPACE.sm,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AUTH.bg,
    borderRadius: RADIUS.base,
    borderWidth: 1,
    borderColor: AUTH.border,
    paddingHorizontal: SPACE.lg,
    minHeight: 48,
  },
  inputWrapFocused: {
    borderColor: AUTH.text,
  },
  inputWrapError: {
    borderColor: AUTH.error,
  },
  input: {
    flex: 1,
    color: AUTH.text,
    fontSize: TYPE.bodyMd.fontSize,
    paddingVertical: SPACE.md,
  },
  // Tombol mata: 44x44, menempel 4px dari tepi kanan kolom
  eyeButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    alignItems: "center",
    justifyContent: "center",
    marginRight: -SPACE.md,
  },
  fieldHint: {
    ...TYPE.caption,
    color: AUTH.muted,
    marginTop: SPACE.sm,
  },
  fieldError: {
    ...TYPE.caption,
    color: AUTH.error,
    marginTop: SPACE.sm,
  },

  // Pesan error dari server (mis. kata sandi salah)
  formError: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.sm,
    backgroundColor: AUTH.errorBg,
    borderRadius: RADIUS.base,
    borderWidth: 1,
    borderColor: AUTH.error,
    padding: SPACE.md,
    marginBottom: SPACE.lg,
  },
  formErrorText: {
    flex: 1,
    ...TYPE.bodySm,
    color: AUTH.error,
  },

  // Tombol utama (putih) dan sekunder (garis tepi)
  button: {
    backgroundColor: AUTH.text,
    borderRadius: RADIUS.lg,
    minHeight: 50,
    paddingHorizontal: SPACE.xl,
    paddingVertical: SPACE.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    ...TYPE.labelLg,
    color: AUTH.onPrimary,
  },
  buttonOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: AUTH.border,
  },
  buttonOutlineText: {
    color: AUTH.text,
  },
  buttonDisabled: {
    opacity: 0.6,
  },

  // Baris "Belum punya akun? Daftar di sini". Area sentuh 44 dipertahankan,
  // margin negatif menjaga jarak visual tetap 20 dari tombol dan tepi kartu.
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 7,
    marginBottom: -13,
  },
  switchText: {
    ...TYPE.bodySm,
    color: AUTH.muted,
  },
  switchLink: {
    ...TYPE.labelMd,
    color: AUTH.text,
    marginLeft: SPACE.xs,
  },
  switchLinkWrap: {
    minHeight: 44,
    justifyContent: "center",
  },

  // Tab Profil
  profileBody: {
    paddingHorizontal: SPACE.lg,
    paddingTop: SPACE.lg,
    paddingBottom: NAV_CLEARANCE, // ruang untuk navbar melayang
    gap: SPACE.xl,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.lg,
    padding: SPACE.lg,
    borderRadius: RADIUS.xl,
    backgroundColor: AUTH.surface,
    borderWidth: 1,
    borderColor: AUTH.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: AUTH.border,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    ...TYPE.headlineMd,
    color: AUTH.text,
  },
  profileInfo: {
    flex: 1,
    gap: SPACE.xs,
  },
  profileName: {
    ...TYPE.titleLg,
    color: AUTH.text,
  },
  profileEmail: {
    ...TYPE.bodySm,
    color: AUTH.muted,
  },
  profileEmpty: {
    color: AUTH.muted,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  menuCard: {
    backgroundColor: AUTH.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: AUTH.border,
    overflow: "hidden",
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACE.md,
    minHeight: 56,
    paddingHorizontal: SPACE.xl,
  },
  menuRowDivider: {
    borderTopWidth: 1,
    borderTopColor: AUTH.border,
  },
  menuText: {
    flex: 1,
    ...TYPE.bodyMd,
    color: AUTH.text,
  },
  // Tombol Keluar: garis tepi, ikon merah
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACE.sm,
    minHeight: 48,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: AUTH.border,
    backgroundColor: "transparent",
  },
  signOutText: {
    ...TYPE.labelMd,
    color: AUTH.text,
  },
  spacer: {
    height: 10,
  },
});
