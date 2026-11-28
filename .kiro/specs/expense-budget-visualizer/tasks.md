# Tasks: Expense & Budget Visualizer

## Status Legend
- [ ] To Do
- [x] Done
- [~] In Progress

---

## Phase 1 — Core Structure

- [x] **TASK-001** Buat file `index.html` dengan struktur HTML dasar
  - Header, balance card, form transaksi, section chart
  - Hubungkan ke `css/style.css` dan `js/script.js`
  - _Requires: REQ-001, REQ-003_

- [x] **TASK-002** Buat file `css/style.css` dengan layout dasar
  - Setup CSS custom properties untuk color system
  - Layout container menggunakan CSS Grid
  - Styling untuk header, balance card, form card
  - _Requires: REQ-010_

- [x] **TASK-003** Buat file `js/script.js` dengan inisialisasi variabel dan konstanta
  - Definisikan `STORAGE_KEY`, `CATEGORY_STORAGE_KEY`, `THEME_STORAGE_KEY`, `SORT_STORAGE_KEY`
  - Referensikan semua elemen DOM yang dibutuhkan
  - Definisikan `DEFAULT_CATEGORIES` dan `categoryColors`
  - _Requires: REQ-009_

---

## Phase 2 — Transaksi (CRUD)

- [x] **TASK-004** Implementasi fungsi tambah transaksi
  - Validasi semua field form (nama, amount, kategori)
  - Buat transaction object dengan ID unik (`Date.now()`)
  - Push ke array dan simpan ke LocalStorage
  - Tampilkan pesan sukses dan reset form
  - _Requires: REQ-001_

- [x] **TASK-005** Implementasi fungsi render daftar transaksi
  - Render setiap transaksi sebagai list item dengan nama, jumlah, kategori
  - Tambahkan tombol Delete di setiap item
  - Tampilkan empty state jika tidak ada transaksi
  - Update badge jumlah item (`transactionCount`)
  - _Requires: REQ-001, REQ-002_

- [x] **TASK-006** Implementasi fungsi hapus transaksi
  - Filter array transactions berdasarkan ID
  - Simpan ke LocalStorage setelah penghapusan
  - Re-render list, balance, dan chart
  - _Requires: REQ-002_

- [x] **TASK-007** Implementasi fungsi update total balance
  - Hitung total dari semua amount di array transactions
  - Format sebagai mata uang USD
  - Tampilkan di elemen `#totalBalance`
  - _Requires: REQ-003_

---

## Phase 3 — Kategori

- [x] **TASK-008** Implementasi populate dropdown kategori
  - Render DEFAULT_CATEGORIES dan customCategories ke `<select>`
  - Dipanggil ulang setiap kali kategori berubah
  - _Requires: REQ-004_

- [x] **TASK-009** Implementasi tambah kategori kustom
  - Validasi input (tidak kosong, tidak duplikat, maks 40 karakter)
  - Push ke array customCategories dan simpan ke LocalStorage
  - Re-render dropdown dan tags kategori
  - Tampilkan pesan sukses atau error
  - _Requires: REQ-005_

- [x] **TASK-010** Implementasi hapus kategori kustom
  - Filter array customCategories berdasarkan nama
  - Simpan ke LocalStorage
  - Re-render dropdown dan tags
  - _Requires: REQ-005_

- [x] **TASK-011** Implementasi render tags kategori kustom
  - Tampilkan setiap kategori kustom sebagai tag dengan tombol ×
  - _Requires: REQ-005_

---

## Phase 4 — Visualisasi

- [x] **TASK-012** Implementasi fungsi render pie chart
  - Group transaksi per kategori dan hitung subtotal
  - Hitung persentase tiap kategori
  - Bangun string `conic-gradient` secara dinamis
  - Apply ke elemen `#pieChart`
  - Tampilkan empty state jika tidak ada transaksi
  - _Requires: REQ-006_

- [x] **TASK-013** Implementasi render legenda chart
  - Render setiap kategori dengan warna, nama, dan persentase
  - Assign warna dari `categoryColors` atau `extraColorPalette`
  - _Requires: REQ-006_

- [x] **TASK-014** Implementasi sistem warna kategori
  - Warna tetap untuk 3 kategori bawaan
  - Assign warna dari palet fallback untuk kategori kustom
  - Fungsi `getCategoryColor(category)` sebagai single source of truth
  - _Requires: REQ-006_

---

## Phase 5 — Sorting

- [x] **TASK-015** Implementasi fungsi sort transaksi
  - Tambahkan `<select>` sort dengan 4 opsi
  - Implementasi logika sort untuk setiap opsi
  - Simpan preferensi sort ke LocalStorage
  - Load preferensi sort saat halaman dibuka
  - _Requires: REQ-007_

---

## Phase 6 — Dark Mode

- [x] **TASK-016** Implementasi sistem dark mode via CSS variables
  - Definisikan semua color variables di `:root` (light mode)
  - Override variables di `[data-theme="dark"]`
  - Tambahkan transisi CSS yang halus
  - _Requires: REQ-008_

- [x] **TASK-017** Implementasi toggle dark/light mode di JavaScript
  - Fungsi `toggleTheme()`, `applyTheme()`, `saveTheme()`, `loadTheme()`
  - Apply tema saat halaman pertama dibuka
  - Simpan preferensi ke LocalStorage
  - _Requires: REQ-008_

---

## Phase 7 — Persistensi & Load

- [x] **TASK-018** Implementasi load data dari LocalStorage saat startup
  - Load transactions, customCategories, theme, sort preference
  - Handle error jika LocalStorage tidak tersedia atau data corrupt
  - _Requires: REQ-009_

- [x] **TASK-019** Inisialisasi aplikasi saat halaman dimuat
  - Panggil semua fungsi render awal (balance, transactions, chart, categories)
  - Apply tema dan sort preference yang tersimpan
  - _Requires: REQ-009_

---

## Phase 8 — Responsiveness & Polish

- [x] **TASK-020** Implementasi responsive layout
  - CSS Grid untuk content-grid (2 kolom di desktop, 1 kolom di mobile)
  - Media query untuk breakpoint ≤ 768px
  - _Requires: REQ-010_

- [x] **TASK-021** Tambahkan atribut aksesibilitas
  - `aria-label` pada tombol theme toggle dan pie chart
  - `role="status"` pada pesan feedback form
  - `aria-label` pada input kategori baru
  - _Requires: REQ-010_

---

## Phase 9 — Potential Improvements (Backlog)

- [ ] **TASK-022** Tambahkan fitur edit transaksi (inline editing)
  - _Requires: REQ-001, REQ-002_

- [ ] **TASK-023** Tambahkan fitur filter transaksi berdasarkan kategori

- [ ] **TASK-024** Tambahkan fitur ekspor data ke CSV

- [ ] **TASK-025** Tambahkan fitur budget limit per kategori dengan indikator peringatan

- [ ] **TASK-026** Tambahkan animasi saat transaksi ditambah atau dihapus

- [ ] **TASK-027** Tambahkan konfirmasi dialog sebelum menghapus transaksi

- [ ] **TASK-028** Support multi-currency (IDR, EUR, dll)

---

## Summary

| Phase | Tasks | Status |
|-------|-------|--------|
| Phase 1 — Core Structure | TASK-001 s/d 003 | ✅ Done |
| Phase 2 — Transaksi | TASK-004 s/d 007 | ✅ Done |
| Phase 3 — Kategori | TASK-008 s/d 011 | ✅ Done |
| Phase 4 — Visualisasi | TASK-012 s/d 014 | ✅ Done |
| Phase 5 — Sorting | TASK-015 | ✅ Done |
| Phase 6 — Dark Mode | TASK-016 s/d 017 | ✅ Done |
| Phase 7 — Persistensi | TASK-018 s/d 019 | ✅ Done |
| Phase 8 — Responsiveness | TASK-020 s/d 021 | ✅ Done |
| Phase 9 — Backlog | TASK-022 s/d 028 | ⏳ To Do |
