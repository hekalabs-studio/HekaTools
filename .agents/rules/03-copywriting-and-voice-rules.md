---
trigger: model_decision
description: "Standar copywriting, struktur penulisan judul H1/H2, penamaan tombol aksi (CTA), dan larangan kosakata AI klise (anti-slop copy)."
---

# 03. Copywriting & Voice Standards

Pedoman penulisan salinan teks, judul, dan nada suara (*tone of voice*) agar situs terdengar berkarakter kuat, profesional, faktual, dan bebas dari kalimat klise buatan mesin.

## Batasan Kepadatan Kata & Fakta Keras

1. **Budget Kata per Layar:**
   - Batasi salinan teks antara **60 hingga 80 kata per layar** (di luar teks UI mock-up atau tabel data).
   - Hindari paragraf pembuka yang panjang dan bertele-tele.
2. **Aturan Judul Utama (`<h1>`):**
   - Heading utama pada Hero wajib menyebutkan secara langsung apa kategori produk/jasa yang dijual dan kepada siapa produk itu ditujukan (atau lokasi spesifik untuk tempat fisik).
   - Pada situs Game: wajib menyebutkan nama game dan genrenya secara gamblang.
3. **Satu Fakta Nyata di Layar Pertama:**
   - Layar pertama wajib menyertakan minimal 1 data/angka nyata yang spesifik (misalnya spesifikasi performa, harga mulai dari, jumlah integrasi, atau tahun berdiri), bukan klaim kosong tanpa bukti.
4. **Kata Benda pada Setiap Heading:**
   - Setiap sub-heading (`<h2>`, `<h3>`) wajib mengandung kata benda (*noun*) konkret, bukan sekadar kalimat sifat abstrak.

## Penamaan Tombol Aksi (CTA Constraints)

1. **Formula Kata Kerja + Objek:**
   - Setiap teks tombol aksi wajib menggunakan pola **Kata Kerja + Objek** (*Verb + Object*).
   - Contoh Benar: `"Buka Rekening"`, `"Unduh Aplikasi"`, `"Pesan Kamar"`, `"Mulai Uji Coba Gratis"`.
   - Contoh Salah: `"Klik di Sini"`, `"Selengkapnya"`, `"Mulai"`, `"Submit"`.
2. **Batas Tombol Aksi di Hero:**
   - Hero maksimal memiliki 2 tombol aksi (1 aksi primer solid dan 1 aksi sekunder).
   - Dilarang mengulang tombol dengan aksi yang sama lebih dari dua kali dalam satu layar.

## Larangan Kosakata Klise (Anti-Slop Copy)

Dilarang keras menggunakan kata-kata marketing generik atau istilah klise khas AI seperti:
- *Seamless, streamline, cutting-edge, revolutionize, next-gen, game-changer.*
- *Supercharge, unlock your potential, bespoke, state-of-the-art, elevate.*
- Frasa pujian diri tanpa bukti seperti: *"Solusi terbaik untuk semua kebutuhan Anda"*.

Setiap klaim yang diasumsikan sementara wajib diberi tanda atribut `data-assumed`.
