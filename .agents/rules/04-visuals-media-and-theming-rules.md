---
trigger: model_decision
description: "Aturan aset visual, tema palet warna, tipografi, dan perlakuan khusus berdasarkan kategori bisnis (software, gaming, hardware, place, service)."
---

# 04. Visuals, Media & Business-Kind Invariants

Pedoman penggunaan media, sistem palet warna, tipografi, dan batasan estetika yang ditentukan secara ketat berdasarkan kategori bisnis klien.

## Klasifikasi Jenis Bisnis & Perlakuannya

Deklarasikan jenis bisnis pada tag `<html data-type="..." data-radius="..." data-buttons="...">`:

| Kategori Bisnis | Nilai Atribut | Karakteristik Visual Wajib |
| :--- | :--- | :--- |
| **Software, SaaS, Dev Tools, Fintech** | `data-type="software"` | UI aplikasi interaktif asli (HTML/CSS) di dalam `app-frame` (diff kode, tabel analitik), diagram berdenyut, palet modern. |
| **Gaming** | `data-type="software"` (site-kind: gaming) | H1 nama game, visual lanskap/key-art *full-bleed*, tanpa kartu fitur generic. |
| **Hardware & Perangkat Fisik** | `data-type="product"` (site-kind: tech) | Foto nyata produk fisik, visual potongan/komponen detail, diagram spesifikasi teknis. |
| **Produk Fisik Umum & Brand Konsumen** | `data-type="product"` | Minimal 2 foto per layar, palet warna tegas, tanpa efek shader/canvas. |
| **Layanan & Jasa Profesional** | `data-type="service"` | Foto staf dan ruang kerja nyata, ikon perangkat resmi, 0–1 diagram diam (*still diagram*). |
| **Tempat Fisik (Kafe, Hotel, Resto, Toko)** | `data-type="place"` | **12–20 foto asli**, warna dasar datar (*flat grounds*), informasi jam buka & alamat terintegrasi, **tanpa efek shader/canvas/WebGL**. |

## Sistem Palet Warna & Sudut Border (Radius)

1. **Aturan Warna Violet / Lavender:**
   - Dilarang memilih palet violet/lavender sebagai tema utama visual. Jika generator menghasilkan violet, ganti dengan palet lain.
2. **Skala Border Radius (`data-radius`):**
   - `sharp` (sudut tajam / 0–2px): Untuk Fintech, alat pengembang (Developer Tools), dan platform keamanan data.
   - `soft` (sudut melengkung halus / 6–10px): Standar default untuk sebagian besar SaaS dan situs korporat.
   - `round` (sudut membulat penuh): Untuk aplikasi konsumen kasual.
   - `square`: Khusus tempat fisik (kafe, galeri arsitektur, studio).

## Batasan Grafis WebGL & Diagram

- **Batas Konteks WebGL:** Maksimal 4 konteks WebGL aktif secara bersamaan dalam satu halaman untuk menjaga performa rendering GPU dan RAM browser.
- **Diagram Card:** Gunakan visual diagram struktural ringkas (misal: *hub-and-spoke* atau alur proses 3 tahap) dengan animasi denyut sinyal (*pulses*) pada garis koneksi untuk produk teknologi.
