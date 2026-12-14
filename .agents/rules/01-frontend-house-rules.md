---
trigger: model_decision
description: "Aturan utama dan larangan mutlak frontend: standar anti-slop, larangan caption, pencegahan aset palsu, dan prinsip estetika berkelas."
---

# 01. Frontend House Rules & Core Invariants

Pedoman ini adalah 9 aturan emas (*House Rules*) dan batasan mutlak yang mengungguli aturan frontend lainnya. Wajib dipatuhi saat membangun antarmuka web profesional setara standar figma.com dan x.ai.

## 9 Aturan Emas (House Rules)

1. **Dilarang Menaruh Caption/Keterangan di Bawah Visual:**
   - Tidak boleh ada caption atau deskripsi penjelasan di bawah gambar, foto, ilustrasi, atau render visual.
   - Kredit lisensi gambar diletakkan terpusat pada satu baris di bagian footer.
2. **Semua Visual Wajib Ter-render Penuh:**
   - Visual tidak boleh menghasilkan ruang kosong (*empty ground*) di semua breakpoint resolusi: 1440px, 1024px, 768px, dan 390px.
3. **Satu Seksi Per Layar (One Section Per Screen):**
   - Hero wajib berdiri sendiri memenuhi layar pertama.
   - Setiap seksi berikutnya wajib memiliki tinggi tepat 1 atau 2 layar pada viewport 1440x900.
   - Tidak boleh ada judul atau bagian dari seksi berikutnya yang mengintip di bawah layar aktif.
4. **Tepi Konten Seimbang (Equal Edges):**
   - Tepi konten kiri dan kanan wajib simetris dan sejajar mengikuti batas grid/kontainer (`.wrap`). Dilarang ada pergeseran tepi sepihak.
5. **Mikro-Interaksi Hover yang Halus & Tenang:**
   - Kartu yang dapat diklik terangkat tipis 2px saat di-hover.
   - Foto melakukan zoom halus sebesar 1.02x–1.03x di dalam frame.
   - Tombol bereaksi bertahap saat di-hover dan tertekan saat diklik (*press feedback*).
   - Dilarang efek miring berlebih (*3D tilt*), carousel yang berputar otomatis, atau tab dengan timer otomatis.
6. **Utamakan Foto Asli Berkualitas Tinggi:**
   - Gunakan foto nyata yang kontekstual, bukan ilustrasi generik, stock foto klise, atau gambar hasil render AI tanpa konteks.
7. **Ikon Produk Nyata Berwarna Penuh (Full-Colour Icons):**
   - Gunakan ikon asli beresolusi penuh dari platform atau teknologi yang sebenarnya, bukan ikon garis buatan tangan (*line icon*) generik.
8. **Efek Shader & WebGL Hanya untuk Bidang Teknis:**
   - Efek visual kompleks, background shader, dan WebGL interaktif hanya diperbolehkan untuk kategori teknis (Software, SaaS, AI, Developer Tools, Gaming, Fintech, Hardware).
   - Bisnis fisik lokal (kafe, bakery, penginapan, klinik, toko) dilarang menggunakan efek shader—wajib menggunakan fotografi asli berkualitas.
9. **Standar Format Alamat & Kontak Publik:**
   - Alamat hanya menyebutkan nama jalan dan distrik/kota (tanpa nomor rumah fiktif, kodepos acak, atau koordinat palsu).
   - Formulir dan link kontak contoh wajib menggunakan domain standar pengujian `.example`.

---

## Larangan Keras (Never List)

- **Dilarang Animasi Scroll-Jacking:** Jangan pernah menggunakan efek elemen yang memudar (*fade-in*) per seksi saat scroll, efek paralaks pada teks, scroll pembajak arah (*scroll-jacking*), atau elemen berkedip acak.
- **Dilarang Warna Violet / Lavender pada Tema Utama:** Warna ungu/violet/lavender dilarang digunakan sebagai warna aksen, background utama, gradient, atau tint desain dasar situs.
- **Dilarang Data & Testimoni Palsu:** Dilarang mencantumkan testimoni, quote, angka metrik, atau logo klien yang fiktif / buatan.
- **Dilarang Stock Photo Mengaku Produk Klien:** Foto pengganti (*stand-in*) wajib dideklarasikan secara jujur dan tidak boleh mengklaim logo atau merk orang lain.
