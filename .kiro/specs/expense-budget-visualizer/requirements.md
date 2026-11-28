# Requirements: Expense & Budget Visualizer

## Overview

Expense & Budget Visualizer adalah aplikasi web personal finance tracker berbasis browser yang memungkinkan pengguna mencatat, mengategorikan, dan memvisualisasikan pengeluaran mereka. Aplikasi ini berjalan sepenuhnya di browser tanpa backend, menggunakan HTML, CSS, dan JavaScript murni dengan LocalStorage sebagai penyimpanan data.

---

## User Stories

### 1. Manajemen Transaksi

**REQ-001** — Sebagai pengguna, saya ingin menambahkan transaksi baru dengan nama item, jumlah uang, dan kategori, agar saya bisa mencatat setiap pengeluaran saya.

**Acceptance Criteria:**
- Form memiliki field: Item Name (teks, maks 60 karakter), Amount (angka, min $0.01), dan Category (dropdown)
- Semua field wajib diisi sebelum form bisa di-submit
- Setelah berhasil ditambahkan, transaksi langsung muncul di daftar tanpa reload halaman
- Muncul pesan konfirmasi setelah transaksi berhasil ditambahkan
- Form direset ke kondisi kosong setelah submit berhasil

**REQ-002** — Sebagai pengguna, saya ingin menghapus transaksi yang sudah ada, agar saya bisa mengoreksi pencatatan yang salah.

**Acceptance Criteria:**
- Setiap transaksi memiliki tombol Delete
- Transaksi langsung hilang dari daftar setelah dihapus
- Total balance otomatis diperbarui setelah penghapusan
- Data yang dihapus juga dihapus dari LocalStorage

---

### 2. Total Balance

**REQ-003** — Sebagai pengguna, saya ingin melihat total pengeluaran saya secara real-time, agar saya tahu berapa total uang yang sudah dikeluarkan.

**Acceptance Criteria:**
- Total balance ditampilkan dalam format mata uang USD (contoh: $125.50)
- Balance diperbarui otomatis setiap kali transaksi ditambah atau dihapus
- Menampilkan $0.00 saat belum ada transaksi

---

### 3. Kategori

**REQ-004** — Sebagai pengguna, saya ingin memilih kategori untuk setiap transaksi dari daftar yang tersedia, agar pengeluaran saya bisa dikelompokkan dengan baik.

**Acceptance Criteria:**
- Tersedia 3 kategori bawaan: Food, Transport, Fun
- Kategori ditampilkan sebagai dropdown di form transaksi

**REQ-005** — Sebagai pengguna, saya ingin membuat kategori kustom, agar saya bisa menyesuaikan kategorisasi sesuai kebutuhan saya.

**Acceptance Criteria:**
- Tersedia input field dan tombol untuk menambah kategori baru
- Nama kategori baru langsung tersedia di dropdown form transaksi
- Kategori kustom ditampilkan sebagai tags dengan tombol hapus
- Kategori kustom disimpan di LocalStorage
- Tidak boleh ada nama kategori yang duplikat (case-insensitive)
- Muncul pesan error jika nama kategori sudah ada atau kosong

---

### 4. Visualisasi Pie Chart

**REQ-006** — Sebagai pengguna, saya ingin melihat pie chart yang menampilkan proporsi pengeluaran per kategori, agar saya bisa memahami pola belanja saya secara visual.

**Acceptance Criteria:**
- Pie chart dirender menggunakan CSS `conic-gradient` tanpa library eksternal
- Setiap kategori memiliki warna yang berbeda dan konsisten
- Pie chart diperbarui otomatis setiap ada perubahan transaksi
- Menampilkan pesan kosong jika belum ada transaksi
- Tersedia legenda yang menampilkan nama kategori, warna, dan persentase

---

### 5. Sorting Transaksi

**REQ-007** — Sebagai pengguna, saya ingin mengurutkan daftar transaksi berdasarkan beberapa kriteria, agar saya lebih mudah menemukan transaksi tertentu.

**Acceptance Criteria:**
- Tersedia opsi sort: Default (terbaru pertama), Amount Terendah ke Tertinggi, Amount Tertinggi ke Terendah, Kategori A–Z
- Pilihan sort disimpan di LocalStorage dan tetap aktif setelah refresh
- Daftar transaksi langsung diurutkan ulang saat opsi sort diubah

---

### 6. Dark Mode

**REQ-008** — Sebagai pengguna, saya ingin bisa beralih antara mode terang dan gelap, agar tampilan aplikasi nyaman di berbagai kondisi pencahayaan.

**Acceptance Criteria:**
- Tersedia tombol toggle dark/light mode di header
- Ikon berubah: 🌙 untuk mode terang (klik untuk gelap), ☀️ untuk mode gelap (klik untuk terang)
- Pilihan tema disimpan di LocalStorage dan tetap aktif setelah refresh
- Transisi antar tema berjalan halus

---

### 7. Persistensi Data

**REQ-009** — Sebagai pengguna, saya ingin data transaksi dan preferensi saya tersimpan di browser, agar data tidak hilang saat halaman di-refresh.

**Acceptance Criteria:**
- Semua transaksi disimpan di LocalStorage dengan key `expenseBudgetTransactions`
- Kategori kustom disimpan dengan key `expenseBudgetCustomCategories`
- Preferensi tema disimpan dengan key `expenseBudgetTheme`
- Preferensi sort disimpan dengan key `expenseBudgetSort`
- Data otomatis dimuat kembali saat halaman dibuka

---

### 8. Aksesibilitas & UI

**REQ-010** — Sebagai pengguna, saya ingin antarmuka yang responsif dan mudah digunakan di berbagai ukuran layar.

**Acceptance Criteria:**
- Layout menggunakan CSS Grid yang responsif
- Tampilan menyesuaikan diri di layar mobile, tablet, dan desktop
- Semua elemen interaktif memiliki label yang sesuai untuk screen reader (`aria-label`)
- Pie chart memiliki atribut `role="img"` dan `aria-label`
- Pesan status form menggunakan `role="status"`

---

## Constraints

- Tidak menggunakan framework JavaScript (React, Vue, dll)
- Tidak menggunakan library chart eksternal (Chart.js, D3, dll)
- Tidak memerlukan backend atau database
- Data disimpan hanya di LocalStorage browser pengguna
- Mata uang yang ditampilkan: USD ($)
- Batas panjang nama item: 60 karakter
- Batas panjang nama kategori: 40 karakter
