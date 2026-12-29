# Absolute Cinema — UI/UX Update

## Acuan desain
Perubahan mengikuti PDF `Untitled.pdf` (1 halaman), yang memperlihatkan layar Masuk, Daftar, Beranda, Jelajah, Detail Film, Favorit Saya, Langganan, dan Profil.

## Batas perubahan
Hanya penyesuaian tampilan/layout dan ukuran visual. Tidak ada perubahan pada autentikasi, validasi, navigasi, pengambilan data, Supabase, daftar film, aturan rating, atau perilaku tombol.

## File yang diubah
- `styles/theme.ts` — penyelarasan warna latar, surface, border, dan chip pada tema gelap.
- `styles/authStyles.ts` — kartu autentikasi lebih terukur, ikon merek lebih ringkas, serta kartu profil lebih padat.
- `styles/homeStyles.ts` — tinggi area film unggulan dan ukuran poster pada baris film.
- `components/HomeScreen.tsx` — tinggi gradasi hero diselaraskan dengan tinggi hero baru.
- `styles/exploreStyles.ts` — ukuran poster kartu jelajah dan jarak daftar.
- `styles/detailStyles.ts` — tinggi area poster detail dan jarak isi.
- `styles/navStyles.ts` — lebar maksimum dan padding navigasi bawah.
- `app/(tabs)/favorites.tsx` — ukuran poster di kartu favorit.

## Struktur project
```text
absolute-cinema/
├── app/
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── sign-in.tsx
│   │   └── sign-up.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── explore.tsx
│   │   ├── favorites.tsx
│   │   ├── subscription.tsx
│   │   └── profile.tsx
│   ├── movie/[id].tsx
│   └── _layout.tsx
├── components/       # Komponen UI yang dapat digunakan ulang
├── context/          # AuthContext dan MoviesContext
├── data/             # Data film lokal
├── functions/        # Utilitas film dan integrasi TMDB
├── lib/              # Supabase, auth, dan secure storage
├── styles/           # Design tokens dan stylesheet
├── types/            # Tipe data TypeScript
├── assets/
├── app.json
└── package.json
```

## Menjalankan project
```bash
npm install
npx expo start
```
