# La Varuna Kintamani — Website Resmi, Galeri TikTok & Admin Portal

Website profil akomodasi, pemandian air panas alami, direktori daftar harga dalam folder kaca interaktif (*Glass UI*), galeri 10 konten review TikTok `@lavaruna`, sistem pemesanan langsung ke WhatsApp, serta **Admin Dashboard** berbasis PostgreSQL + Firebase Authentication.

## Fitur Utama

- **Frontend Glass UI & Booking WhatsApp**: Pemilihan tipe vila, paket menginap, sesi pemandian air panas, kalkulasi estimasi harga (`IDR` / `USD`), dan pencatatan pesanan otomatis ke database sebelum membuka WhatsApp.
- **Galeri Review TikTok (`@lavaruna`)**: Menampilkan 10 konten review pilihan dengan filter kategori (`Room Tour`, `Hot Spring`, `Sunrise View`, `Honeymoon`, `Dining`) dan modal pratinjau/tautan langsung ke TikTok.
- **Admin Portal (`/#admin` atau klik `Admin Portal` di footer)**:
  - **Ringkasan & Grafik**: KPI omzet aktif, jumlah pesanan, rata-rata nilai booking, grafik batang pendapatan harian, dan komposisi kategori pesanan.
  - **Pesanan Masuk**: Daftar pesanan website/WhatsApp, pencarian, filter status (`pending`, `confirmed`, `checked_in`, `completed`, `cancelled`), balas WhatsApp 1-klik.
  - **Harga & Paket**: Edit tarif weekday/weekend vila, gambar, spesifikasi, serta tambah/ubah/hapus paket retreat.
  - **CMS Frontend & TikTok**: Ubah foto hero, logo, gambar hot spring & dining, headline, nomor WhatsApp, harga Day Pass, serta tambah/edit/hapus item galeri review TikTok secara dinamis.

## Teknologi yang Digunakan

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, Lucide React
- **Backend & Database**: Express (`server.ts`), PostgreSQL (`pg` + `drizzle-orm`)
- **Autentikasi Admin**: Firebase Authentication (Google Sign-In) & Firebase Admin SDK

## Prasyarat Sistem (Windows)

Proyek ini kompatibel dengan environment:
- **Windows 10 / 11** (PowerShell)
- **Node.js v26.13.0** (atau Node.js v20+ LTS)
- **npm v11.20.0**
- **Git v2.56.0**

## Cara Menjalankan Secara Lokal

1. Masuk ke direktori proyek melalui terminal / Windows PowerShell:
   ```powershell
   cd path\ke\folder\la-varuna-kintamani
   ```

2. Install seluruh dependency:
   ```powershell
   npm install
   ```

3. Siapkan koneksi database PostgreSQL melalui environment runtime (`.env` lokal Anda dengan variabel `SQL_HOST`, `SQL_PORT`, `SQL_USER`, `SQL_PASSWORD`, `SQL_DATABASE`, serta opsional `ADMIN_EMAIL` untuk akun Google admin). *Di lingkungan Google AI Studio, koneksi Cloud SQL PostgreSQL dan Firebase Auth sudah aktif secara otomatis.*

4. Jalankan server pengembangan (Express API + Vite frontend pada port `3000`):
   ```powershell
   npm run dev
   ```

5. Buka browser ke `http://localhost:3000` (atau `http://localhost:3000/#admin` untuk membuka Admin Portal).

## Daftar Perintah npm

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan backend Express & frontend Vite pada port `3000` |
| `npm run build` | Membuild aplikasi frontend produksi ke folder `dist/` |
| `npm start` | Menjalankan server produksi (`node server.ts`) |
| `npm run lint` | Memeriksa tipe data TypeScript (`tsc --noEmit`) |
| `npm run clean` | Menghapus folder hasil build `dist/` secara aman di Windows & Linux/macOS |
