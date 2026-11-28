# Design: Expense & Budget Visualizer

## Architecture Overview

Aplikasi ini adalah **Single Page Application (SPA)** statis yang berjalan sepenuhnya di browser. Tidak ada server, tidak ada API, tidak ada build step. Tiga file utama membentuk keseluruhan aplikasi:

```
index.html      → Struktur dan markup halaman
css/style.css   → Semua styling termasuk dark mode via CSS variables
js/script.js    → Logika aplikasi, manipulasi DOM, dan LocalStorage
```

---

## Data Model

### Transaction Object
```js
{
  id: string,        // Timestamp unik, e.g. "1700000000000"
  name: string,      // Nama item, maks 60 karakter
  amount: number,    // Jumlah dalam USD, min 0.01
  category: string   // Nama kategori
}
```

### LocalStorage Keys
| Key | Tipe Data | Isi |
|-----|-----------|-----|
| `expenseBudgetTransactions` | JSON Array | Array of Transaction objects |
| `expenseBudgetCustomCategories` | JSON Array | Array of string (nama kategori) |
| `expenseBudgetTheme` | String | `"light"` atau `"dark"` |
| `expenseBudgetSort` | String | `"default"`, `"amount-asc"`, `"amount-desc"`, `"category-az"` |

---

## Component Structure

Halaman dibagi menjadi beberapa section fungsional:

```
<main.container>
├── <header.page-header>          → Judul, subtitle, tombol theme toggle
├── <section.balance-card>        → Tampilan total balance
├── <section.form-card>           → Form tambah transaksi
├── <section.form-card>           → Panel custom categories
└── <section.content-grid>
    ├── <section.panel>           → Daftar transaksi + sort
    └── <section.panel.chart>     → Pie chart + legenda
```

---

## UI Layout

### Desktop (> 768px)
```
┌─────────────────────────────────────┐
│           HEADER + THEME TOGGLE      │
├─────────────────────────────────────┤
│              BALANCE CARD            │
├─────────────────────────────────────┤
│            ADD TRANSACTION FORM      │
├─────────────────────────────────────┤
│           CUSTOM CATEGORIES          │
├──────────────────┬──────────────────┤
│  TRANSACTION LIST│    PIE CHART      │
│  (sort, items)   │    (chart+legend) │
└──────────────────┴──────────────────┘
```

### Mobile (≤ 768px)
Section transaction list dan pie chart ditumpuk secara vertikal (stack), bukan side-by-side.

---

## Color System

Warna dikelola lewat CSS Custom Properties (variables) sehingga dark mode bisa diimplementasikan hanya dengan mengganti nilai variable di `[data-theme="dark"]`.

### Light Mode
```css
--bg-primary: #f5f7fa
--bg-card: #ffffff
--text-primary: #1a1a2e
--text-secondary: #6b7280
--accent: #25bd78
--border: #e5e7eb
```

### Dark Mode
```css
--bg-primary: #0f0f1a
--bg-card: #1a1a2e
--text-primary: #f0f0f5
--text-secondary: #9ca3af
--accent: #25bd78
--border: #2d2d44
```

### Category Colors
| Kategori | Warna |
|----------|-------|
| Food | `#25bd78` |
| Transport | `#3198d5` |
| Fun | `#f28a32` |
| Custom (1–10) | Palet fallback dari `extraColorPalette` |

---

## Core Logic Flow

### Tambah Transaksi
```
User submit form
  → Validasi input (nama, amount > 0, kategori dipilih)
  → Buat transaction object dengan ID = Date.now()
  → Push ke array transactions[]
  → Simpan ke LocalStorage
  → Re-render: transaction list, balance, pie chart
  → Tampilkan pesan sukses, reset form
```

### Hapus Transaksi
```
User klik Delete
  → Filter transactions[] (buang item dengan ID yang cocok)
  → Simpan ke LocalStorage
  → Re-render: transaction list, balance, pie chart
```

### Render Pie Chart
```
Hitung total amount semua transaksi
  → Group transaksi per kategori, hitung subtotal tiap kategori
  → Hitung persentase tiap kategori (subtotal / total * 100)
  → Bangun string conic-gradient dari persentase kumulatif
  → Apply ke element #pieChart via style.background
  → Render legenda dengan nama, warna, dan persentase
```

### Sort Transaksi
```
User ubah sortSelect
  → Simpan preferensi ke LocalStorage
  → Buat salinan array transactions (jangan mutate asli)
  → Sort salinan berdasarkan kriteria yang dipilih
  → Re-render transaction list
```

---

## Rendering Strategy

Semua rendering dilakukan dengan **innerHTML injection** — tidak ada framework virtual DOM. Fungsi render dipanggil ulang setiap kali state berubah:

- `renderTransactions()` → rebuild seluruh transaction list
- `renderChart()` → rebuild pie chart dan legenda
- `updateBalance()` → update tampilan total balance
- `renderCustomCategories()` → rebuild tags kategori kustom
- `populateCategoryDropdown()` → rebuild option di `<select>`

---

## Validation Rules

| Field | Rule |
|-------|------|
| Item Name | Wajib diisi, maks 60 karakter, tidak boleh hanya spasi |
| Amount | Wajib diisi, harus angka, min $0.01 |
| Category | Wajib dipilih (tidak boleh nilai kosong `""`) |
| Nama kategori baru | Tidak boleh kosong, tidak duplikat (case-insensitive), maks 40 karakter |

---

## Accessibility Design

- Semua input memiliki `<label>` yang terhubung
- Tombol theme toggle menggunakan `aria-label="Toggle dark mode"`
- Pie chart menggunakan `role="img"` dan `aria-label`
- Pesan feedback form menggunakan `role="status"` agar dibaca screen reader
- Warna tidak dijadikan satu-satunya indikator informasi (dilengkapi dengan teks legenda)
