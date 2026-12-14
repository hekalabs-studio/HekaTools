# 🐧 Menjalankan HekaTools di Linux & Termux PRoot (Android)

> ✅ **Cross-platform**: Seluruh pencarian binary (`ffmpeg`, `yt-dlp`, `soffice`, `realesrgan`, `python`) di `lib/binaries.js`, `lib/ytdlp.js`, `lib/ffmpeg.js`, `lib/pdfConvert.js`, `lib/spawnWithTimeout.js` secara otomatis mendeteksi sistem operasi (`process.platform`).

Tidak ada baris kode yang perlu diubah. Hal yang dibutuhkan:

1. 📦 Instalasi dependensi sistem Linux (ffmpeg, yt-dlp, python3, fonts)
2. 🔁 Menjalankan web server HekaTools (systemd atau pm2)

---

## 🚀 1. Instalasi di VPS / Server Linux (Ubuntu & Debian)

```bash
# 1. Masuk ke folder HekaTools
cd HekaTools

# 2. Berikan izin eksekusi dan jalankan script installer otomatis
chmod +x scripts/setup-linux.sh
./scripts/setup-linux.sh

# 3. Jalankan server HekaTools
npm start
```

Buka browser: `http://localhost:3000` atau `http://<IP-SERVER>:3000`. Portal HekaTools langsung tampil dan siap digunakan!

---

## 📱 2. Instalasi di Android via Termux PRoot (Ubuntu / Debian)

Modul visual HekaTools seperti `@napi-rs/canvas` dan `sharp` membutuhkan pustaka `glibc` standar Linux (ARM64). Oleh karena itu, di Android disarankan menggunakan **Termux + proot-distro**:

```bash
# Di Termux (luar proot):
pkg update && pkg upgrade -y
pkg install -y proot-distro git
proot-distro install ubuntu
proot-distro login ubuntu

# Di dalam proot Ubuntu:
# Navigasi / clone HekaTools
cd HekaTools
chmod +x scripts/setup-termux-proot.sh
./scripts/setup-termux-proot.sh

# Jalankan server
npm start
```

Akses dari browser HP: `http://localhost:3000` atau dari laptop pada jaringan WiFi yang sama: `http://<IP-HP>:3000`.

---

## ♾️ 3. Menjalankan 24/7 di Background

### Opsi A: Systemd Service (VPS / Server Linux)

```bash
sudo cp scripts/hekatools.service /etc/systemd/system/hekatools.service
# Edit User dan WorkingDirectory di file tersebut
sudo systemctl daemon-reload
sudo systemctl enable --now hekatools

# Pantau log realtime:
sudo journalctl -u hekatools -f
```

### Opsi B: PM2 (Sangat Direkomendasikan untuk Termux & VPS)

```bash
npm install -g pm2
pm2 start server.js --name hekatools
pm2 save
pm2 startup
pm2 logs hekatools
```

---

## 📋 Tabel Dependensi Fitur HekaTools di Linux

| Fitur HekaTools                    | Dependensi Linux                  | Cara Pemasangan                                                          |
| ---------------------------------- | --------------------------------- | ------------------------------------------------------------------------ |
| Audio & Voice Note (Opus 64k)      | ffmpeg                            | `sudo apt install -y ffmpeg`                                             |
| Video Downloader & YouTube Clipper | yt-dlp                            | `pip3 install --break-system-packages -U yt-dlp`                         |
| Penjernih Foto AI (HDR & Upscale)  | Real-ESRGAN / Fallback PicsArt    | Otomatis diunduh oleh `setup-linux.sh` ke `bin/`                         |
| Konversi Dokumen ke PDF            | LibreOffice (opsional)            | `sudo apt install -y libreoffice`                                        |
| Konversi PDF ke Word, Excel, PPTX  | Python3 + Poppler + PDF libraries | `sudo apt install -y python3 python3-pip poppler-utils` lalu pip install |
| Hapus Latar Belakang (Remove BG)   | @imgly/background-removal-node    | Otomatis via `npm install`                                               |
| Scan Teks OCR                      | Tesseract.js WASM                 | Otomatis via `npm install`                                               |
| Stiker Brat & Quote Chat           | Font Microsoft (Arial, Impact)    | `sudo apt install -y ttf-mscorefonts-installer`                          |
