# La Varuna Kintamani — Website Resmi & Sistem Booking WhatsApp

Website profil akomodasi, pemandian air panas alami, direktori daftar harga dalam folder kaca interaktif (*Glass UI*), serta sistem pemesanan langsung ke WhatsApp untuk **La Varuna Kintamani, Bali**.

## Teknologi yang Digunakan

- **React 19** (`react`, `react-dom`)
- **TypeScript**
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion` untuk animasi transisi *spring* pada folder & modal)
- **Lucide React** (`lucide-react`)

---

## Prasyarat Sistem (Windows)

Proyek ini sudah disesuaikan agar kompatibel dengan environment:
- **Windows 10 / 11** (PowerShell)
- **Node.js v26.13.0** (atau Node.js v20+ LTS)
- **npm v11.20.0**
- **Git v2.56.0**

---

## Cara Menjalankan di Windows PowerShell

1. **Ekstrak atau clone** folder proyek ke komputer Anda, lalu buka **Windows PowerShell** dan masuk ke direktori proyek:
   ```powershell
   cd path\ke\folder\la-varuna-kintamani
   ```

2. **Install seluruh dependency** menggunakan `npm`:
   ```powershell
   npm install
   ```

3. **Jalankan development server**:
   ```powershell
   npm run dev
   ```

4. **Buka di browser**:
   Akses alamat berikut di Chrome / Edge / Firefox:
   ```text
   http://localhost:3000
   ```

---

## Daftar Perintah npm

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan lokal Vite di port `3000` |
| `npm run build` | Membuild aplikasi produksi ke folder `dist/` sekaligus menyalin aset `src/assets` |
| `npm run preview` | Menjalankan pratinjau hasil build produksi (`dist/`) di port `3000` |
| `npm run lint` | Memeriksa tipe data TypeScript (`tsc --noEmit`) |
| `npm run clean` | Menghapus folder hasil build `dist/` secara aman di Windows & Linux/macOS |

---

## Struktur Aset & Konfigurasi Lokal

- **Logo & Foto Utama**: Tersimpan lokal di `public/assets/lavaruna-logo-round.png` dan `public/assets/aistudio/IMG_4163_634cae7d.webp`.
- **Foto Vila, Hot Spring & Dining**: Tersimpan lokal di `src/assets/images/` dan otomatis ikut tersalin saat `npm run build`.
- **Environment Variable (`.env`)**: Tidak diperlukan file `.env` untuk menjalankan website di localhost karena seluruh konten, harga, folder informasi, dan penyusun pesan WhatsApp berjalan langsung di browser.
- **Layanan Eksternal (Koneksi Internet)**:
  - **Google Fonts** (`Plus Jakarta Sans` & `DM Sans`) dimuat melalui `<link>` di `index.html` (memiliki fallback font sistem jika dibuka offline).
  - **Tombol Booking WhatsApp** mengarah ke `https://wa.me/6281239001234` dengan teks pesanan terformat otomatis.
  - **Tautan Instagram & Google Maps** membuka halaman eksternal saat diklik.

> **Catatan Nomor WhatsApp Admin:** Jika ingin mengganti nomor WhatsApp tujuan reservasi, ubah nilai `whatsappNumber` dan `whatsappDisplay` pada `RESORT_CONTACT` di file `src/data/resortData.ts`.
