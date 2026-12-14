# 🌐 HekaTools — Portal Serbaguna & Studio Alat Digital Modern

> **All-in-One Digital Tools & AI Web Application**: Unduh media sosial tanpa watermark, potong segmen video panjang secara instan, olah stiker & foto AI, konversi berkas multi-format, hingga asisten interaktif Mode AI Google — cepat, privat, dan bebas iklan.

---

## 📑 Daftar Isi

- [✨ Fitur Utama & Keunggulan](#-fitur-utama--keunggulan)
- [🧰 Katalog 22 Studio & Alat Digital](#-katalog-22-studio--alat-digital)
- [🤖 Mode AI Google (Serba Tahu)](#-mode-ai-google-serba-tahu)
- [🚀 Panduan Instalasi Cepat](#-panduan-instalasi-cepat)
  - [1. Windows (Lokal / Desktop)](#1-windows-lokal--desktop)
  - [2. Linux (Ubuntu / Debian / VPS)](#2-linux-ubuntu--debian--vps)
  - [3. Android (Termux via PRoot)](#3-android-termux-via-proot)
  - [4. macOS](#4-macos)
- [⚙️ Konfigurasi (`config.js`)](#️-konfigurasi-configjs)
- [♾️ Menjalankan 24/7 di Background](#️-menjalankan-247-di-background)
- [🗂️ Struktur Direktori](#️-struktur-direktori)
- [🔌 REST API Endpoints](#-rest-api-endpoints)
- [❓ FAQ & Troubleshooting](#-faq--troubleshooting)
- [📜 Lisensi](#-lisensi)

---

## ✨ Fitur Utama & Keunggulan

- 🎬 **YouTube Clipper Studio**: Potong menit tertentu dari video YouTube berdurasi panjang (hingga 4+ jam) langsung dari server tanpa harus mengunduh video penuh.
- ⚡ **Pilihan Resolusi Fleksibel**: Mulai dari 360p Hemat hingga 1080p Full HD dengan bitrate maksimal untuk hasil jernih dan tajam.
- 🎨 **Desain Elegan & Bersih**: Tampilan modern terinspirasi *Toolifix*, 100% menggunakan ikon vektor SVG solid profesional tanpa emoji klise.
- 📱 **Responsif Dual-Device**: Tampilan 2 kolom lapang pada layar PC/Desktop, dan otomatis bertransformasi menjadi **Native Bottom Sheet** dengan touch target nyaman ($\ge 44\text{px}$) pada perangkat mobile Android/iOS.
- 🌓 **Tema Gelap & Terang**: Dukungan Dark Mode dan Light Mode terintegrasi dengan preferensi tersimpan di peramban.
- 🖥️ **Cross-Platform Murni**: Didesain mandiri untuk berjalan lancar di Windows, Linux VPS, macOS, dan Android Termux.

---

## 🧰 Katalog 22 Studio & Alat Digital

HekaTools menyediakan 22 modul studio mandiri yang terbagi dalam 3 suite terintegrasi:

### 1. Media & Downloader Suite
| Alat | Deskripsi | Format Output |
|---|---|---|
| **YouTube Clipper** | Potong segmen rentang waktu video YouTube panjang tanpa unduh full berkas | MP4 (1080p, 720p, 480p, 360p) & MP3 |
| **Video Downloader** | Unduh video dan audio dari TikTok (No-WM), YouTube, Instagram (Reels), Facebook, CapCut, dan Pinterest | MP4 HD & MP3 Audio |
| **Stiker WhatsApp** | Buat stiker WebP transparan instan langsung dari gambar/foto | Stiker WebP (EXIF Ready) |
| **Konverter Dokumen** | Konversi dokumen antar format: Word (.docx), PDF, Excel (.xlsx), PowerPoint (.pptx), dan Gambar | PDF, DOCX, XLSX, PPTX, PNG |
| **Voice Note (VN)** | Ubah berkas video atau audio menjadi format Voice Note resmi WhatsApp | Audio OGG/Opus 64k |

### 2. AI & Creative Studio
| Alat | Deskripsi | Teknologi |
|---|---|---|
| **Brat Sticker Studio** | Buat stiker teks viral bergaya album Brat dengan palet warna solid kustom | Canvas Native Engine |
| **Hapus Background** | Hapus latar belakang foto objek/manusia secara instan dan transparan | In-Browser & Server AI Model |
| **Brat Video MP4** | Buat video animasi teks bertahap bergaya Brat dengan format looping | FFmpeg Animation Engine |
| **Quote Chat Maker** | Buat gambar kutipan percakapan WhatsApp estetik beresolusi tinggi | Vector Chat Renderer |
| **Penjernih Foto HDR** | Perjelas dan tingkatkan ketajaman resolusi foto buram hingga 2x–4x lipat | Real-ESRGAN / AI Upscaler |
| **Pewarna Foto Lawas** | Beri warna realistis pada foto hitam-putih kenangan secara otomatis | Recolor AI Deep Learning |
| **Google AI Smart Chat** | Tanya jawab cerdas, problem-solving, analisis sains, dan bantuan coding interaktif | Gemini / Groq / DeepSeek |
| **AI Image Generator** | Hasilkan karya seni fotorealistis, 3D, atau anime dari instruksi teks | FLUX Engine (Pollinations) |

### 3. Utilitas & Edukasi Suite
| Alat | Deskripsi | Sumber Data / Engine |
|---|---|---|
| **Scan Teks (OCR)** | Ekstrak dan salin teks langsung dari foto, hasil scan, atau tangkapan layar | Tesseract OCR WASM |
| **Tagihan Listrik PLN** | Periksa rincian pelanggan, daya, pemakaian kWh, dan total tagihan listrik pascabayar | Data Resmi PLN Online |
| **QR Code Studio** | Buat kode QR kustom (URL, teks, WiFi) serta pindai kode QR via file/kamera | High-Density QR Engine |
| **Teks ke Suara (TTS)** | Ubah teks tulisan menjadi audio ucapan MP3 alami dalam 6 pilihan bahasa | Google TTS Multi-Language |
| **Pemendek Link** | Perpendek URL panjang menjadi tautan ringkas dan aman dibagikan | TinyURL / Isgd API |
| **Portal Religi & Ibadah** | Al-Qur'an 114 surat lengkap dengan tafsir/audio, jadwal sholat kota, dan Alkitab digital | Kemenag & API Alkitab |
| **KBBI & Wikipedia** | Pencarian definisi resmi KBBI V dan artikel ensiklopedia Wikipedia Indonesia | Kamus Resmi Kemdikbud & Wikipedia |
| **Cuaca & Kode Pos** | Prakiraan cuaca BMKG dan pencarian kode pos wilayah seluruh Indonesia | Data BMKG & Pos Indonesia |
| **Pencari Lirik Lagu** | Temukan lirik lengkap lagu Indonesia dan mancanegara beserta nama artis | Lyrics Database API |

---

## 🤖 Mode AI Google (Serba Tahu)

Fitur khusus workspace layar penuh yang menyediakan pengalaman asisten AI cerdas:
- **Multimodal Attachment**: Lampirkan foto soal ujian (matematika, fisika, kimia), tugas kuliah, atau berkas dokumen (PDF/Word/Teks) untuk dianalisis dan diselesaikan secara runtut.
- **Tanya Jawab Cerdas**: Terhubung ke model mutakhir (Google Gemini, Groq Llama, DeepSeek).
- **Aksi Cepat Interaktif**: Tombol sekali klik untuk rangkum materi, cari bug dan koreksi kode program, terjemahan natural multi-bahasa, serta perancangan ide konten kreatif.

---

## 🚀 Panduan Instalasi Cepat

Pastikan perangkat Anda sudah terpasang **Node.js versi 18 atau lebih baru**.

### 1. Windows (Lokal / Desktop)

1. **Clone atau Unduh Repository**:
   ```bash
   git clone https://github.com/username/HekaTools.git
   cd HekaTools
   ```
2. **Pasang Dependensi**:
   ```bash
   npm install
   ```
3. **Jalankan Aplikasi**:
   ```bash
   npm start
   ```
4. Buka peramban di `http://localhost:3000`.

---

### 2. Linux (Ubuntu / Debian / VPS)

Tersedia skrip instalasi otomatis untuk memasang seluruh dependensi sistem (`ffmpeg`, `yt-dlp`, `python3`, `poppler`, font Microsoft, dll.):

```bash
# 1. Masuk ke direktori HekaTools
cd HekaTools

# 2. Berikan izin eksekusi dan jalankan skrip setup
chmod +x scripts/setup-linux.sh
./scripts/setup-linux.sh

# 3. Jalankan server
npm start
```
Buka browser: `http://localhost:3000` atau `http://<IP-VPS-KAMU>:3000`.

---

### 3. Android (Termux via PRoot)

> 💡 **PENTING: Mengapa Harus Menggunakan PRoot di Termux?**  
> Modul visual HekaTools seperti `@napi-rs/canvas` (pembuat stiker Brat & Quote Chat) dan `sharp` (pengolah gambar) membutuhkan pustaka sistem `glibc` standar Linux (ARM64). Termux murni (*native*) menggunakan `Bionic libc` bawaan Android sehingga paket pra-kompilasi native module tersebut akan gagal dipasang. Dengan menggunakan **Termux + proot-distro (Ubuntu/Debian)**, sistem berjalan di atas lingkungan glibc Linux seutuhnya yang **100% kompatibel**.

#### Langkah-langkah Instalasi di Termux:

**Langkah A — Di Lingkungan Termux (di luar proot):**
```bash
# 1. Update paket Termux
pkg update && pkg upgrade -y

# 2. Pasang proot-distro dan git
pkg install -y proot-distro git

# 3. Pasang container Ubuntu ARM64
proot-distro install ubuntu

# 4. Masuk ke dalam Ubuntu
proot-distro login ubuntu
```

**Langkah B — Di Dalam Terminal Ubuntu (prompt berubah menjadi `root@localhost`):**
```bash
# 5. Clone repository HekaTools
git clone https://github.com/username/HekaTools.git
cd HekaTools

# 6. Jalankan skrip setup otomatis khusus Termux PRoot
chmod +x scripts/setup-termux-proot.sh
./scripts/setup-termux-proot.sh

# 7. Jalankan server HekaTools
npm start
```

**Langkah C — Mengakses Website HekaTools:**
- **Dari HP yang sama**: Buka Chrome / Brave di HP Anda, ketik `http://localhost:3000`.
- **Dari Laptop / Tablet lain (satu WiFi)**: Ketik IP HP Anda di browser laptop, misalnya `http://192.168.1.50:3000`.

**Tips Agar Termux Tidak Ditutup Paksa oleh Android:**
1. Di Termux (luar proot), aktifkan pengunci latar belakang: `termux-wake-lock`.
2. Di pengaturan HP Android: Masuk ke *Settings > Apps > Termux > Battery*, pilih opsi **Unrestricted** (Bebas / Tanpa Penghemat Baterai).

---

### 4. macOS

```bash
cd HekaTools
chmod +x scripts/setup-macos.sh
./scripts/setup-macos.sh
npm start
```

---

## ⚙️ Konfigurasi (`config.js`)

Salin berkas `config.example.js` menjadi `config.js` jika ingin menyesuaikan port atau kunci API AI pihak ketiga:

```javascript
module.exports = {
  // Port web server (default: 3000)
  webPort: process.env.PORT || 3000,

  // API Key Google Gemini AI (Opsional - untuk respons AI lebih cepat & stabil)
  geminiApiKey: process.env.GEMINI_API_KEY || "",

  // API Key Groq Llama (Opsional - untuk fallback solver AI)
  groqApiKey: process.env.GROQ_API_KEY || "",

  // Batas rate limit & ukuran file
  rateLimitMaxRequests: 60,
  maxUploadSizeMB: 50,
};
```

---

## ♾️ Menjalankan 24/7 di Background

### Opsi 1: Menggunakan PM2 (Direkomendasikan untuk Termux & VPS)

PM2 memastikan server otomatis menyala kembali jika terjadi crash:

```bash
# Pasang PM2 secara global
npm install -g pm2

# Jalankan server HekaTools
pm2 start server.js --name hekatools

# Simpan konfigurasi proses
pm2 save

# Lihat log aktivitas server secara realtime
pm2 logs hekatools

# Perintah kontrol lain:
pm2 stop hekatools     # Hentikan sementara
pm2 restart hekatools  # Muat ulang server
```

### Opsi 2: Menggunakan Systemd Service (Khusus VPS / Server Linux)

```bash
# 1. Salin berkas service
sudo cp scripts/hekatools.service /etc/systemd/system/hekatools.service

# 2. Edit User dan WorkingDirectory sesuai path server Anda
sudo nano /etc/systemd/system/hekatools.service

# 3. Aktifkan dan jalankan service
sudo systemctl daemon-reload
sudo systemctl enable --now hekatools

# 4. Pantau status dan log
sudo systemctl status hekatools
sudo journalctl -u hekatools -f
```

---

## 🗂️ Struktur Direktori

```text
HekaTools/
├── bin/                    # Binary utilitas pendukung (yt-dlp, ffmpeg untuk OS tertentu)
├── config.js               # Pengaturan port, API key AI, dan konfigurasi server
├── data/                   # Penyimpanan file cookies atau data sesi pendukung
├── lib/                    # Mesin pemrosesan backend
│   ├── binaries.js         # Deteksi path binary otomatis lintas OS
│   ├── bratCanvas.js       # Engine grafis stiker Brat
│   ├── ffmpeg.js           # Engine konversi audio & voice note
│   ├── gemini.js           # Integrasi model Google Gemini AI
│   ├── libreoffice.js      # Pengonversi dokumen kantor
│   ├── ocr.js              # Pemindai teks Tesseract
│   ├── removebg.js         # Penghapus latar belakang gambar
│   ├── upscale.js          # Penjernih resolusi foto HDR
│   ├── ytClipper.js        # Pemotong segmen durasi YouTube tanpa unduh penuh
│   └── ytdlp.js            # Engine pengunduh media sosial
├── scripts/                # Skrip instalasi otomatis lintas platform
│   ├── hekatools.service   # Definisi daemon systemd Linux
│   ├── setup-linux.sh      # Skrip setup otomatis Ubuntu/Debian VPS
│   ├── setup-macos.sh      # Skrip setup otomatis macOS Homebrew
│   └── setup-termux-proot.sh # Skrip setup otomatis Android Termux
├── web/                    # Aplikasi web frontend & REST server
│   ├── aiStream.js         # Layanan streaming respons AI SSE
│   ├── mediaStore.js       # Pengelola penyimpanan media sementara
│   ├── rateLimiter.js      # Pengaman throttling & brute-force request
│   ├── server.js           # REST API router & static file server
│   └── public/             # Aset web client-side
│       ├── index.html      # Struktur visual utama & 22 modal studio
│       ├── css/style.css   # Desain styling, tema warna, & bottom sheet mobile
│       └── js/app.js       # Logika interaksi frontend, API client, & filter
├── package.json            # Daftar dependensi modul Node.js
└── server.js               # Berkas entry-point utama aplikasi
```

---

## 🔌 REST API Endpoints

HekaTools juga dapat diintegrasikan sebagai backend API oleh aplikasi lain:

| Metode | Endpoint | Keterangan |
|---|---|---|
| `POST` | `/api/tools/clipper/info` | Ambil metadata video YouTube (judul, thumbnail, durasi) |
| `POST` | `/api/tools/clipper` | Potong segmen rentang waktu video YouTube (`startTime`, `endTime`, `resolution`, `format`) |
| `POST` | `/api/tools/download` | Unduh video/audio media sosial (`url`, `format`, `resolution`) |
| `POST` | `/api/tools/brat` | Buat gambar stiker teks Brat (`text`, `color`) |
| `POST` | `/api/tools/removebg` | Hapus background foto (`imageBase64`) |
| `POST` | `/api/tools/hdr` | Tingkatkan resolusi foto (`imageBase64`, `scale`: 2 atau 4) |
| `POST` | `/api/tools/convert` | Konversi audio menjadi Voice Note WhatsApp (`fileBase64`) |
| `POST` | `/api/tools/docconvert` | Konversi dokumen PDF/Word/Excel (`fileBase64`, `fromType`, `toType`) |
| `POST` | `/api/tools/imagegen` | Hasilkan gambar AI (`prompt`, `style`, `ratio`) |
| `POST` | `/api/tools/ocr` | Ekstraksi teks dari gambar (`imageBase64`) |
| `POST` | `/api/tools/pln` | Cek tagihan listrik pascabayar (`customerId`) |
| `POST` | `/api/tools/qr` | Buat kode QR (`text`) |
| `POST` | `/api/tools/tts` | Hasilkan ucapan suara MP3 (`text`, `lang`) |
| `POST` | `/api/tools/shortlink` | Buat URL pendek (`url`) |
| `POST` | `/api/tools/ai` | Tanya jawab asisten AI (`prompt`, `provider`, `attachment`) |
| `GET`  | `/api/tools/weather?q={kota}` | Prakiraan cuaca kota BMKG |
| `GET`  | `/api/tools/kodepos?q={keyword}` | Pencarian kode pos wilayah |
| `GET`  | `/api/tools/wikipedia?q={kata}` | Pencarian ensiklopedia Wikipedia |
| `GET`  | `/api/tools/kbbi?word={kata}` | Definisi kata kamus resmi KBBI V |
| `GET`  | `/api/tools/quran/surahs` | Daftar 114 surat Al-Qur'an |
| `GET`  | `/api/tools/lyrics?q={judul}` | Pencarian lirik lagu |

---

## ❓ FAQ & Troubleshooting

#### 1. Mengapa video klip YouTube dipotong dengan cepat tanpa perlu menunggu unduh 4 jam?
HekaTools memanfaatkan fitur pemotongan stream langsung dari *yt-dlp* dan *ffmpeg* via protokol streaming `time-offset`. Server hanya menyedot potongan byte pada detik yang ditentukan saja, sehingga proses berlangsung sangat cepat (dalam hitungan detik) dan sangat hemat kuota server.

#### 2. Mengapa opsi resolusi dan format tidak terpotong lagi di layar HP?
Semua dropdown telah disempurnakan dengan teks opsi ringkas, padding khusus panah vektor SVG, dan penataan kolom fleksibel 100% lebar pada layar berukuran $\le 520\text{px}$.

#### 3. Apakah foto dan dokumen yang saya unggah disimpan secara permanen di server?
**Tidak.** Seluruh berkas pemrosesan (thumbnail, audio, foto, klip) disimpan sementara di memori buffer atau direktori `tmp/` lokal dan otomatis dibersihkan secara berkala untuk menjamin privasi pengguna.

---

## 📜 Lisensi

Didistribusikan di bawah lisensi **MIT License**. Hak Cipta &copy; 2026 **HekaLabs Studio** / Novemas Heka Alfarizi.
