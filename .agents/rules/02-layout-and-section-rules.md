---
trigger: glob
globs: "*.html, *.jsx, *.tsx, *.vue, *.svelte, *.astro, *.css"
description: "Aturan geometri layar, struktur layout kontainer, pembagian seksi, dan penataan hierarki grid."
---

# 02. Layout & Section Grid Invariants

Pedoman tata letak struktur seksi dan geometri halaman web untuk memastikan presisi visual, keseimbangan elemen, dan konsistensi antar-halaman.

## Geometri Seksi & Skala Layar

1. **Rasio Tinggi Seksi:**
   - Setiap seksi menggunakan atribut CSS variabel tinggi seksi `--h: 1` (tepat 1 viewport layar) atau `--h: 2` (tepat 2 viewport layar).
   - Dilarang membiarkan seksi berukuran tanggung (misalnya 1.4 layar) yang menyisakan ruang kosong canggung atau memotong judul seksi berikutnya.
2. **Struktur DOM Semantik:**
   - Setiap blok seksi utama wajib menggunakan hierarki:
     ```html
     <main>
       <section class="hero" data-enter>
         <div class="wrap"> ... </div>
       </section>
       <section id="..." class="...">
         <div class="wrap">
           <h2>Judul Seksi</h2>
           ...
         </div>
       </section>
     </main>
     ```
   - Setiap seksi memiliki satu pembungkus kontainer (`.wrap`).
   - Elemen `<h2>` diletakkan paling atas (*top-aligned*) di dalam kontainer seksi.
3. **Kedalaman Kotak (Nesting Limit):**
   - Batasi kedalaman pembungkus visual maksimal 2 tingkat kotak (*box nesting*). Hindari wrapper `div` bertingkat yang tidak perlu.

## Skala & Penempatan Objek Produk

1. **Ukuran Objek Produk Dominan:**
   - Objek produk utama harus ditampilkan dengan skala besar dan jelas (*anchor scale*), bukan berukuran kecil di dalam kotak abu-abu di tengah layar.
   - Objek produk penuh hanya boleh memimpin seksi Hero dan **maksimal 2 seksi berikutnya**. Seksi sisanya wajib menampilkan visual pendukung lain (detail suku cadang, interaksi pengguna, diagram kerja, atau tim).
2. **Variasi Sudut Pandang:**
   - Setiap seksi yang menampilkan produk wajib menggunakan sudut pengambilan gambar yang berbeda. Dilarang menampilkan gambar atau sudut pandang yang sama di dua seksi berbeda.
3. **Frame Aset Klien (Client Asset Slots):**
   - Jika video trailer, screenshot aplikasi, atau render CAD dari klien belum tersedia, sediakan frame terstruktur yang utuh (seperti tag `<video>` dengan poster stand-in dan komentar jelas), bukan membiarkan seksi kosong.
