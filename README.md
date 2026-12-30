<div align="center">

<img src="assets/icon.png" width="96" alt="Ikon Absolute Cinema" />

# Absolute Cinema

Aplikasi mobile untuk menjelajah film, menonton trailer, dan menyimpan favorit.

![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white)

</div>

> Tugas Praktikum Pemrograman Mobile, Laboratorium Informatika, Universitas Muhammadiyah Malang.

## ✨ Fitur

| Area | Yang bisa dilakukan |
| --- | --- |
| 🏠 Beranda | Carousel film unggulan, rating tertinggi, dan film terbaru |
| 🔍 Jelajah | Cari judul, genre, tahun, atau sinopsis, serta filter genre |
| 🎬 Detail | Sinopsis, rating, durasi, pemutar trailer, pengingat nonton |
| ❤️ Koleksi | Favorit dan riwayat tontonan per akun |
| 🔔 Notifikasi | Push film baru dan riwayatnya (geser untuk menghapus) |
| 👤 Akun | Daftar, masuk, foto profil, ganti password, hapus akun |
| ⚡ Data | Sinkron Realtime dan skeleton loading |

## 🛠️ Teknologi

- **Aplikasi:** Expo, React Native, TypeScript, Expo Router
- **Backend:** Supabase (Auth, Postgres, Storage, Realtime, Edge Functions)
- **Data film:** tabel `movies`, dilengkapi poster dan detail dari [TMDB](https://www.themoviedb.org/)
- **Lainnya:** Expo Notifications, Expo Video, Expo SecureStore

## 🚀 Menjalankan Proyek

**Prasyarat:** Node.js LTS, proyek Supabase, token TMDB (API Read Access Token), dan HP Android.

```bash
git clone https://github.com/FarelIrw/ABSOLUTE-CINEMA.git
cd ABSOLUTE-CINEMA
npm install
```

Buat file `.env.local` di root proyek:

```env
EXPO_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
EXPO_PUBLIC_TMDB_TOKEN=<tmdb-read-access-token>
```

> Variabel `EXPO_PUBLIC_*` ikut masuk ke dalam aplikasi. Jangan taruh *service role key* di sini.

Pasang development build sekali, lalu jalankan server:

```bash
npx eas-cli@latest build --profile development --platform android
npx expo start --dev-client
```

Expo Go di Android tidak mendukung push notification, jadi gunakan development build.

## 🗄️ Setup Supabase

1. Jalankan file di `supabase/migrations/` secara berurutan lewat **SQL Editor**.
2. Siapkan tabel `favorites` (`id`, `user_id`, `movie_id`, `created_at`) dan `subscriptions` (memiliki `user_id`) beserta RLS-nya. Keduanya **belum ada di migrasi**.
3. Isi tabel `movies`. Kolom `trailer_url` harus berupa tautan langsung ke file video (misalnya `.mp4` di Supabase Storage), bukan tautan YouTube.

Genre yang diterima: `Action`, `Animation`, `Drama`, `Horror`, `Sci-Fi`, `Thriller`.

### Push notification film baru

1. Pasang kredensial **FCM V1** di EAS.
2. Deploy fungsi dan set secret:
   ```bash
   npx supabase functions deploy notify-new-movie --no-verify-jwt
   npx supabase secrets set WEBHOOK_SECRET=<string-acak-panjang>
   ```
3. Buat **Database Webhook** untuk event `INSERT` pada tabel `movies` yang memanggil fungsi tersebut, dengan header `x-webhook-secret` bernilai sama.

## 📦 Build APK

Isi tiga variabel `EXPO_PUBLIC_*` di environment `preview` pada EAS, lalu:

```bash
npx eas-cli@latest build --profile preview --platform android
```

## 📁 Struktur Proyek

```text
app/          Layar dan rute (Expo Router)
  (auth)/     Masuk dan daftar
  (tabs)/     Beranda, Jelajah, Favorit, Profil
  account/    Pengaturan akun
  movie/      Detail film
components/   Komponen UI
context/      State login dan daftar film
functions/    TMDB, pencarian, pengingat, rute notifikasi
lib/          Klien Supabase, push, avatar, penyimpanan aman
styles/       Tema dan gaya
supabase/     Migrasi database dan Edge Function
types/        Tipe TypeScript
```

## 🧪 Pemeriksaan Kode

```bash
npx tsc --noEmit
npm run lint
```

## 👥 Tim

| NIM | Nama | Branch |
| --- | --- | --- |
| 202410370311496 | Farel Bayu Putra Irawan | `Farel` |
| 202410370311499 | Moh. Khairus Shaleh | `Khairus` |
| 202410370311530 | Adi Purwito | `Adi` |

---

Data dan gambar film dilengkapi oleh TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
