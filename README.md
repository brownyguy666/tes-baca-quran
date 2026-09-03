# 📖 Sistem Asesmen & Sertifikasi Kemampuan Baca Al-Qur'an (Tilawah)
### SMP Negeri 2 Glagah — Banyuwangi, Jawa Timur

Aplikasi web modern dan terpadu untuk pengujian, pemetaan, rekapitulasi, dan sertifikasi kemampuan membaca Al-Qur'an (*tilawah*) peserta didik. Dilengkapi dengan sistem skoring terbobot otomatis, **38 indikator checklist evaluasi tajwid super detail**, lembar rekapitulasi resmi dinas, ekspor Word/Excel, serta generator **sertifikat bernuansa klasik islami berkualitas tinggi**.

---

## 📑 Daftar Isi
1. [🌟 Fitur-Fitur Utama](#-fitur-fitur-utama)
2. [📐 Standar Penilaian & Predikat Kelulusan](#-standar-penilaian--predikat-kelulusan)
3. [🔍 Checklist Evaluasi Tajwid, Makhraj & Kelancaran](#-checklist-evaluasi-tajwid-makhraj--kelancaran)
4. [📜 Sertifikat Resmi & Desain Estetika](#-sertifikat-resmi--desain-estetika)
5. [📊 Rekapitulasi & Pelaporan Resmi](#-rekapitulasi--pelaporan-resmi)
6. [🛠️ Tech Stack](#️-tech-stack)
7. [🗄️ Setup Database (Supabase)](#️-setup-database-supabase)
8. [💻 Panduan Instalasi Lokal](#-panduan-instalasi-lokal)
9. [🚀 Panduan Deployment (Vercel & Netlify)](#-panduan-deployment-vercel--netlify)
10. [📂 Struktur Direktori Proyek](#-struktur-direktori-proyek)
11. [🏛️ Personalia & Pengesahan Sekolah](#️-personalia--pengesahan-sekolah)

---

## 🌟 Fitur-Fitur Utama

### 1. 📊 Dashboard Interaktif & Filter Multi-Kriteria
- **Statistik KPI Real-Time**: Total siswa terdaftar, jumlah siswa yang telah dites, persentase kelulusan, dan rata-rata skor per kelas/sekolah.
- **Penyaringan Cerdas (*Smart Filtering*)**:
  - Filter berdasarkan **Kelas** (misal: 7A, 7B, 8A, 9C, dll.).
  - Filter **Status Pengujian**: *Semua*, *Sudah Dites*, atau *Belum Dites*.
  - Pencarian instan berdasarkan **Nama Murid** atau **NISN**.
  - Pengurutan data (*Sorting*): Nama (A–Z / Z–A), Nilai Tertinggi, Nilai Terendah, dan Waktu Tes Terkini.
- **Shortcut Aksi Cepat**: Memulai tes baru, melihat riwayat tes siswa, atau pratinjau sertifikat dalam satu klik.

### 2. 👥 Manajemen Peserta Didik (Students Management)
- Input data murid satuan (Nama, NISN, Kelas).
- **Import Massal via Spreadsheet (Excel/CSV)** untuk memudahkan pendataan siswa baru setiap tahun ajaran.
- Riwayat pengujian lengkap per siswa (`TestHistory`) yang menampilkan riwayat perkembangan nilai tilawah dari waktu ke waktu.

### 3. 📝 Alur Pengujian Cerdas (New Test Flow)
- **Multi-Step Form**:
  1. *Pilih Murid*: Lengkap dengan indikator apakah siswa sudah pernah dites atau belum.
  2. *Pilih Ayat / Surat Al-Qur'an*: Input surat dan ayat yang diujikan (misal: *QS. Al-Hujurat: 10–13*).
  3. *Penilaian 3 Aspek Berbobot*: Slider interaktif dengan visualisasi warna dan status level real-time.
  4. *Checklist Evaluasi Super Detail*: Terintegrasi dengan catatan otomatis.
- **⚡ Fitur Auto-Sync Slider ke Checklist**:
  - Menggeser slider kriteria langsung mencentang otomatis indikator kesalahan/kelebihan yang lazim terjadi pada rentang skor tersebut.
  - Saklar mode on/off auto-sync, tombol kalkulasi ulang (*Rekomendasi Skor*), dan tombol *Bersihkan Semua*.
  - Guru tetap memiliki kontrol penuh untuk menambah/mengurangi checklist secara manual.
- **Format Catatan Otomatis**: Setiap checklist yang dipilih langsung dirangkum menjadi catatan terstruktur per kategori ke dalam database.

### 4. ⏩ Alur Siswa Berikutnya (Next Student Flow)
- Setelah guru menyelesaikan tes seorang siswa, tersedia tombol pintar:  
  **"Lanjut Tes Siswa Berikutnya di Kelas yang Sama"**
- Sistem langsung memfilter dan menampilkan daftar teman sekelas yang **belum mengikuti tes sama sekali**, menghemat waktu penguji secara signifikan.

---

## 📐 Standar Penilaian & Predikat Kelulusan

### Formula Pembobotan Resmi:
$$\text{Skor Total} = (\text{Skor Makhraj} \times 35\%) + (\text{Skor Tajwid} \times 40\%) + (\text{Skor Kelancaran} \times 25\%)$$

### Tabel Predikat Kelulusan (Continuous Thresholds Tanpa Celah):
Sistem menggunakan batas nilai kontinu sehingga seluruh pecahan desimal (seperti `75.9`, `90.9`, `60.5`) terpetakan dengan tepat tanpa risiko salah masuk remidi:

| Predikat Level | Rentang Nilai | Status | Keterangan & Tindak Lanjut |
| :--- | :---: | :---: | :--- |
| **🌟 Mumtaz (Tartil)** | $91.0 - 100.0$ | **LULUS** | Bacaan istimewa, sangat fasih, tartil, dan memenuhi seluruh kaidah tajwid & makhraj. |
| **✅ Mahir** | $76.0 - 90.9$ | **LULUS** | Membaca dengan lancar, makhraj tepat, dan hukum tajwid terpenuhi dengan baik. |
| **📈 Menengah** | $61.0 - 75.9$ | **LULUS** | Bacaan cukup baik, terdapat beberapa catatan kecil tajwid/waqaf yang perlu pembiasaan. |
| **📚 Dasar (Cukup)** | $50.0 - 60.9$ | **LULUS** | Batas minimal kompetensi tilawah; perlu bimbingan mandiri untuk peningkatan kelancaran. |
| **⚠️ Remidi (Wajib Mengulang)** | $< 50.0$ | **REMIDI** | Belum mencapai batas tuntas; wajib mengikuti bimbingan intensif dan tes remedial. |

---

## 🔍 Checklist Evaluasi Tajwid, Makhraj & Kelancaran

Checklist evaluasi tajwid dibangun dengan **9 Kategori Utama** yang mencakup **38 Butir Indikator Spesifik**. Setiap butir dilengkapi dengan:
- **📖 Definisi Kaidah**: Penjelasan teoritis hukum tajwid/makhraj.
- **🎯 Titik Artikulasi (Makhraj)**: Letak keluarnya huruf pada organ wicara (tenggorokan, lidah, bibir, rongga mulut).
- **👁️ Ciri Pengamatan Guru**: Karakteristik suara yang harus disimak penguji saat murid membaca.
- **🔍 Contoh Uji Teks Arab Besar**: Potongan ayat Al-Qur'an riil untuk menguji kaidah tersebut.
- **ℹ️ Catatan Pengecualian**: Panduan kondisi khusus (misalnya *Idzhar Mutlak* pada kata *dunya*, *bunyan*).

### Ringkasan Kategori:
1. **🗣️ Kelancaran & Adab**: Bacaan Rapi & Tartil 🌟, Tergesa-gesa, Terbata-bata / Sering Mengulang Kata, Suara Kurang Jelas / Terlalu Pelan.
2. **👄 Makhraj (Tempat Keluar Huruf)**: Makhraj & Sifat Huruf Sangat Baik 🌟, 'Ain/Ha'/Kha' Tertukar, Ta'/Tha'/Dal/Dzal Tertukar, Sin/Syin/Tsa Tertukar, Qaf/Kaf Tertukar, Huruf Tebal Kurang Tegas (Tafkhim), Huruf Tipis Terbawa Tebal, Dhad (ض) Tertukar Zho (ظ) / Dal (د).
3. **📜 Hukum Nun Mati & Tanwin**: Idzhar Halqi Jelas 🌟, Idgham Bighunnah Belum Didengungkan, Idgham Bilaghunnah Masih Berdengung, Iqlab Belum Tepat, Ikhfa' Haqiqi Belum Samar.
4. **✨ Hukum Mim Mati**: Idzhar Syafawi Tepat 🌟, Ikhfa' Syafawi Kurang Berdengung, Idgham Mitslain (Mimi) Belum Melebur.
5. **🔔 Ghunnah**: Ghunnah Pas (2 Harakat) 🌟, Ghunnah Kurang Panjang, Ghunnah Berlebihan.
6. **⚡ Qalqalah**: Qalqalah Mantap 🌟, Qalqalah Sughra Kurang Memantul, Qalqalah Kubra (Saat Waqaf) Belum Jelas.
7. **📏 Mad (Panjang-Pendek)**: Mad Thabi'i Pas (2 Harakat) 🌟, Mad Thabi'i Terlalu Cepat (< 2 Harakat), Mad Wajib/Jaiz Kurang Panjang (4-5 Harakat), Mad Lazim Kurang Panjang (6 Harakat), Mad 'Iwadh Belum Tepat, Mad Silah Belum Panjang.
8. **🛑 Waqaf & Ibtida'**: Waqaf & Ibtida' Tepat 🌟, Waqaf di Tengah Kata/Kalimat (Memutus Makna), Ibtida' Kurang Tepat.
9. **💎 Lam & Ra' (Tafkhim/Tarqiq)**: Lam Jalalah Tepat 🌟, Lam Jalalah Tertukar Tebal-Tipis, Ra' Tafkhim/Tarqiq Tertukar.

---

## 📜 Sertifikat Resmi & Desain Estetika

Sertifikat tilawah dirancang dengan standar estetika islami klasik beresolusi tinggi:
- **Latar Belakang Parchment Kuno (*Vintage Arabesque Paper*)**: Nuansa kertas perkamen hangat berbingkai garis ganda klasik.
- **4 Ornamen Sudut Kaligrafi Geometris Islami**: Dihiasi ornamen sudut simetris bergaya istana Andalusia.
- **Medali Bintang 8 Segi (*Rub el Hizb*) & Cap Stempel Emas Timbul (*Gold Wax Seal*)**: Lambang medali prestisius untuk predikat kelulusan siswa.
- **Tipografi Harmonis**:
  - *Amiri* (Khat Arab / Basmalah).
  - *Cormorant Garamond* & *Marcellus* (Header & Nama Peserta Didik).
  - *Poppins* (Keterangan teks dinas & tabel nilai).
- **Rincian Kompetensi**: Menampilkan skor makhraj, tajwid, kelancaran, skor total, predikat level, dan catatan evaluasi tajwid siswa.
- **Blok Pengesahan Ganda**: Ditandatangani oleh Guru Penguji / Koordinator PAI dan Kepala SMP Negeri 2 Glagah.
- **Dukungan Cetak**: Pratinjau interaktif, cetak langsung ke printer (*Print CSS terisolasi A4 Landscape*), atau simpan sebagai dokumen PDF.

---

## 📊 Rekapitulasi & Pelaporan Resmi

Halaman **Rekap & Laporan** (`/reports`) menyediakan fitur pelaporan lengkap untuk keperluan administrasi kurikulum dan dinas pendidikan:

1. **Grafik Batang Capaian Level**: Visualisasi distribusi siswa per tingkat capaian (Mumtaz, Mahir, Menengah, Dasar, Remidi) dan persentase kelas.
2. **Kalkulasi Level Terbanyak Dinamis (*Most Frequent Level*)**: Menampilkan capaian kelompok yang paling dominan di kelas yang sedang difilter.
3. **Cetak Lembar Rekapitulasi Resmi Sekolah**:
   - Dilengkapi **Kop Surat Resmi Pemerintah Kabupaten Banyuwangi - Dinas Pendidikan - SMP Negeri 2 Glagah**.
   - Tabel nilai rinci per siswa (NISN, Nama, Kelas, Tanggal, Rincian 3 Skor, Skor Total, Predikat, dan Status Ketuntasan).
   - Ringkasan statistik (Total Murid, Rata-rata Skor, Jumlah Tuntas, dan Jumlah Remidi).
   - **3 Kolom Tanda Tangan Resmi Pejabat Sekolah**:
     - Kolom Kiri: *Koordinator Guru PAI (AJI BAGUS KHOIRI, S.Pd.)*
     - Kolom Tengah: *Urusan Kurikulum*
     - Kolom Kanan: *Kepala SMP Negeri 2 Glagah (SRIATUN, S.Pd. - NIP. 197006061999032006)*
4. **Ekspor Microsoft Word (.doc)**: Berkas dokumen Word siap cetak dan siap diedit dengan tata letak kop surat, tabel terformat rapi, dan blok tanda tangan.
5. **Ekspor Microsoft Excel (.xlsx)**: Berkas spreadsheet komprehensif berisi seluruh rekapitulasi data nilai siswa.

---

## 🛠️ Tech Stack

| Komponen | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 (Vite 5) | Performa cepat dengan HMR dan arsitektur komponen modular |
| **Styling** | Tailwind CSS v3 + Vanilla CSS | Desain dark mode modern, glassmorphism, dan ornamen islami |
| **Icons** | Lucide React | Ikon modern, ringan, dan konsisten |
| **Routing** | React Router DOM v6 | Navigasi SPA dengan protected route guard |
| **Database & Auth** | Supabase (PostgreSQL) | Layanan cloud database dengan Row Level Security (RLS) |
| **Ekspor Spreadsheet** | SheetJS (`xlsx`) | Pembangkit file Excel (.xlsx) dengan kop dan tabel dinamis |
| **Ekspor Dokumen Word**| Native HTML-Word Blob MIME | Pembangkit file Word (.doc) terformat resmi siap cetak |
| **Ekspor Dokumen PDF** | `jspdf` + `html2canvas` | Konversi pratinjau sertifikat menjadi berkas PDF berkualitas tinggi |
| **Notifikasi** | `react-hot-toast` | Pesan status interaktif yang elegan |
| **Deployment** | Vercel / Netlify | CI/CD otomatis dari branch GitHub `main` |

---

## 🗄️ Setup Database (Supabase)

### 1. Buat Tabel di SQL Editor Supabase
Buka **SQL Editor** pada dashboard Supabase Anda, kemudian jalankan skrip berikut:

```sql
-- ── 1. Tabel Murid ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS murid (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama       TEXT NOT NULL,
  kelas      TEXT NOT NULL,
  nisn       TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── 2. Tabel Hasil Tes ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS hasil_tes (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  murid_id         UUID REFERENCES murid(id) ON DELETE CASCADE,
  tanggal_tes      DATE NOT NULL,
  ayat_dibaca      TEXT,
  skor_makhraj     NUMERIC(5,2) NOT NULL CHECK (skor_makhraj BETWEEN 0 AND 100),
  skor_tajwid      NUMERIC(5,2) NOT NULL CHECK (skor_tajwid BETWEEN 0 AND 100),
  skor_kelancaran  NUMERIC(5,2) NOT NULL CHECK (skor_kelancaran BETWEEN 0 AND 100),
  skor_total       NUMERIC(5,2),
  level            TEXT,
  guru_penguji     TEXT,
  catatan          TEXT,
  extras           JSONB DEFAULT '{}'::jsonb,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── 3. Konfigurasi Row Level Security (RLS) ──────────────────────────────────
ALTER TABLE murid ENABLE ROW LEVEL SECURITY;
ALTER TABLE hasil_tes ENABLE ROW LEVEL SECURITY;

-- Hanya pengguna terotentikasi (Guru/Admin) yang dapat membaca dan memodifikasi
CREATE POLICY "Akses Penuh Guru Terotentikasi - Murid" ON murid
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Akses Penuh Guru Terotentikasi - Hasil Tes" ON hasil_tes
  FOR ALL USING (auth.role() = 'authenticated');
```

### 2. Membuat Akun Penguji (Guru)
1. Buka Supabase Dashboard $\rightarrow$ **Authentication** $\rightarrow$ **Users**.
2. Klik tombol **Add User** $\rightarrow$ **Create User**.
3. Masukkan email dan password guru/penguji.
4. Akun tersebut dapat langsung digunakan untuk login ke dalam aplikasi web.

---

## 💻 Panduan Instalasi Lokal

### 1. Kloning Repositori
```bash
git clone https://github.com/brownyguy666/tes-baca-quran.git
cd tes-baca-quran
```

### 2. Pasang Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment Variables
Salin berkas contoh `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Isikan kredensial Supabase Anda pada file `.env`:
```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Jalankan Server Pengembangan
```bash
npm run dev
```
Aplikasi akan aktif di `http://localhost:5173`.

### 5. Kompilasi untuk Produksi
```bash
npm run build
```

---

## 🚀 Panduan Deployment (Vercel & Netlify)

Aplikasi ini telah dilengkapi file konfigurasi bawaan untuk [`vercel.json`](file:///d:/tes-baca-quran/vercel.json) dan [`netlify.toml`](file:///d:/tes-baca-quran/netlify.toml).

### Deploy via Vercel (Disarankan):
1. Masuk ke dashboard [vercel.com](https://vercel.com).
2. Pilih **Add New** $\rightarrow$ **Project** $\rightarrow$ Pilih repositori `tes-baca-quran`.
3. Pada bagian **Environment Variables**, tambahkan:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Klik tombol **Deploy**.

---

## 📂 Struktur Direktori Proyek

```
tes-baca-quran/
├── public/
│   ├── favicon.svg              # Favicon aplikasi islami
│   ├── school-logo.png          # Logo resmi SMP Negeri 2 Glagah
│   └── seal-gold.png            # Aset cap medali emas stempel
├── src/
│   ├── components/
│   │   ├── CertificateModal.jsx    # Modal dialog pratinjau sertifikat
│   │   ├── CertificateTemplate.jsx # Template sertifikat vintage parchment
│   │   ├── Layout.jsx              # Sidebar navigasi, topbar, dan footer
│   │   └── ProtectedRoute.jsx      # Guard rute terproteksi otentikasi
│   ├── contexts/
│   │   └── AuthContext.jsx         # Pengelola sesi login Supabase
│   ├── lib/
│   │   └── supabase.js             # Inisialisasi Supabase client
│   ├── pages/
│   │   ├── Dashboard.jsx           # Dashboard utama, statistik KPI & filter murid
│   │   ├── Login.jsx               # Halaman login guru penguji
│   │   ├── NewTest.jsx             # Form penilaian multi-step + auto-sync slider
│   │   ├── Reports.jsx             # Rekapitulasi nilai, cetak resmi, export Word/Excel
│   │   ├── Students.jsx            # Kelola data murid & import spreadsheet
│   │   ├── TestHistory.jsx         # Riwayat tes dan perkembangan tiap murid
│   │   └── TestResult.jsx          # Ringkasan hasil tes & tombol lanjut murid berikutnya
│   ├── utils/
│   │   ├── pdfGenerator.js         # Generator cetak dan unduh dokumen PDF
│   │   ├── scoring.js              # Formula skoring bobot & ambang batas kontinu level
│   │   └── tajwidChecklist.js      # Basis data 38 butir kriteria checklist tajwid & makhraj
│   ├── App.jsx                     # Rute utama aplikasi
│   ├── index.css                   # Desain global, tipografi, tema & animasi
│   └── main.jsx                    # Entry point React
├── netlify.toml                    # Konfigurasi hosting Netlify
├── vercel.json                     # Konfigurasi hosting Vercel
├── package.json                    # Konfigurasi dependensi proyek
└── README.md                       # Dokumentasi resmi proyek
```

---

## 🏛️ Personalia & Pengesahan Sekolah

Aplikasi ini disesuaikan secara khusus untuk instansi:

- **Nama Sekolah**: SMP Negeri 2 Glagah
- **Kabupaten / Provinsi**: Banyuwangi, Jawa Timur
- **Kepala Sekolah**: **SRIATUN, S.Pd.**  
  *NIP. 197006061999032006*
- **Koordinator Guru PAI / Penguji**: **AJI BAGUS KHOIRI, S.Pd.**

---

© 2026 SMP Negeri 2 Glagah — Terbuka untuk pengembangan pembelajaran Al-Qur'an berkelanjutan.
