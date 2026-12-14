---
trigger: glob
globs: "*.html, *.jsx, *.tsx, *.vue, *.svelte, *.astro, *.css, *.js, *.ts"
description: "Standar animasi mikro, transisi, breakpoint responsif seluler (320px–1440px), target sentuh 44px, dan aksesibilitas WCAG."
---

# 05. Motion, Responsive & Accessibility Invariants

Pedoman wajib untuk fisika animasi, adaptasi responsif layar multi-perangkat (dari desktop 1440px hingga smartphone 320px), serta standar aksesibilitas keyboard dan pembaca layar.

## Fisika Gerakan & Animasi Mikro (Motion Layer)

1. **Animasi Masuk Hero (Hero Entrance):**
   - Elemen Hero melakukan transisi masuk satu kali saat halaman dimuat (`data-enter`).
2. **Durasi Siklus Kartu (Card Loops):**
   - Animasi siklus berulang pada kartu harus memiliki durasi antara **2.5 hingga 4 detik**.
   - Animasi yang berdurasi lebih dari 5 detik wajib dilengkapi tombol jeda (*pause button*).
3. **Preferensi Reduced Motion:**
   - Wajib menyertakan kueri media `@media (prefers-reduced-motion: reduce)`. Ketika aktif, semua animasi harus berhenti seketika dan tidak boleh ada konten yang tertinggal dalam keadaan tersembunyi (*opacity: 0*).
4. **Dilarang Animasi yang Dipaksa Scroll:**
   - Elemen dilarang bergerak atau berpindah tempat mengikuti posisi scroll pengguna, kecuali seksi yang memang dirancang sebagai momen pinned khusus.

## Breakpoint Layar & Pengalaman Seluler (Mobile Invariants)

1. **Uji Resolusi Wajib:**
   - Tampilan wajib diuji bebas cacat pada lebar: **1440px, 1024px, 820px, 768px, 390px, dan 320px**.
2. **Batas Kritis 320px (No Overflow & No Collide):**
   - Pada resolusi 320px, tidak boleh ada elemen yang meluap keluar layar secara horizontal (*no horizontal scrollbar / spill*).
   - Teks dan tombol tidak boleh saling bertumpuk (*no collision*).
3. **Resolusi Smartphone (390px):**
   - Kolom grid bertingkat otomatis disusun menjadi **1 kolom tunggal**.
   - Tombol utama memenuhi lebar kontainer (*full width*).
   - Menu navigasi beralih ke drawer layar penuh (*fullscreen overlay menu*).
4. **Ukuran Area Sentuh (Tap Targets):**
   - Semua tombol, link navigasi, dan kontrol interaktif di luar teks bacaan wajib memiliki tinggi minimal **44px**.
   - Jarak antar target sentuh yang berdekatan minimal **8px** untuk mencegah salah tekan.

## Standar Aksesibilitas (WCAG & Keyboard Navigation)

1. **Skip-to-Content Link:**
   - Sediakan link pintasan navigasi pertama `Skip to content` (`.skip-link`) yang langsung aktif ketika tombol `Tab` pertama kali ditekan.
2. **Fokus Visual Jelas (Focus Ring):**
   - Setiap elemen interaktif yang difokuskan wajib menampilkan ring kontras yang jelas dan tidak boleh tertutup oleh header fixed.
3. **Atribut Aksesibilitas Gambar & Kontrol:**
   - Semua elemen `<img>` wajib memiliki atribut `alt` yang deskriptif.
   - Tombol ikon tanpa teks wajib memiliki atribut `aria-label`.
   - Tombol toggle menu harus mendeklarasikan status `aria-expanded`.
4. **Hirarki Heading & Tabindex:**
   - Urutan heading wajib berjenjang teratur (`<h1>` -> `<h2>` -> `<h3>`) tanpa melompati tingkatan.
   - Dilarang menggunakan nilai `tabindex` lebih besar dari 0 (`tabindex > 0`).
