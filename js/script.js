const STORAGE_KEY = "expenseBudgetTransactions";
const CATEGORY_STORAGE_KEY = "expenseBudgetCustomCategories";
const THEME_STORAGE_KEY = "expenseBudgetTheme";
const SORT_STORAGE_KEY = "expenseBudgetSort";

const form = document.getElementById("expenseForm");
const itemNameInput = document.getElementById("itemName");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const totalBalance = document.getElementById("totalBalance");
const transactionList = document.getElementById("transactionList");
const transactionCount = document.getElementById("transactionCount");
const pieChart = document.getElementById("pieChart");
const chartLegend = document.getElementById("chartLegend");
const chartEmpty = document.getElementById("chartEmpty");
const formMessage = document.getElementById("formMessage");
const newCategoryInput = document.getElementById("newCategoryInput");
const addCategoryBtn = document.getElementById("addCategoryBtn");
const categoryMessage = document.getElementById("categoryMessage");
const customCategoryList = document.getElementById("customCategoryList");
const sortSelect = document.getElementById("sortSelect");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Kategori bawaan yang udah ada dari awal
const DEFAULT_CATEGORIES = ["Food", "Transport", "Fun"];

// Warna khusus untuk tiap kategori bawaan (buat pie chart)
const categoryColors = {
  Food: "#25bd78",
  Transport: "#3198d5",
  Fun: "#f28a32"
};

// Warna cadangan buat kategori buatan sendiri, biar tiap kategori punya warna beda
const extraColorPalette = [
  "#8e6bd8",
  "#d84a8b",
  "#4fc1a6",
  "#e0b93c",
  "#6fa8dc",
  "#c56d4a",
  "#7aa860",
  "#b07fc4",
  "#5d8ec9",
  "#cc7f5e"
];

let customCategories = loadCustomCategories();
let transactions = loadTransactions();
let currentSort = loadSortPreference();

// ================================
// TEMA (Mode Gelap / Terang)
// ================================

function loadTheme() {
  try {
    // Ambil tema yang tersimpan, kalau belum ada pakai "light" (terang)
    return localStorage.getItem(THEME_STORAGE_KEY) || "light";
  } catch (error) {
    return "light";
  }
}

function saveTheme(theme) {
  try {
    // Simpan pilihan tema biar nggak hilang pas halaman di-refresh
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error("Could not save theme:", error);
  }
}

function applyTheme(theme) {
  // Pasang tema di halaman lewat attribute data-theme
  document.documentElement.setAttribute("data-theme", theme);
  // Ikon bulan artinya "ganti ke gelap", ikon matahari artinya "ganti ke terang"
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  // Cek tema yang lagi aktif sekarang
  const current = document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
  // Kalau gelap, ganti ke terang. Kalau terang, ganti ke gelap
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
}

themeToggle.addEventListener("click", toggleTheme);

// ================================
// KATEGORI BUATAN SENDIRI
// ================================

function loadCustomCategories() {
  try {
    // Ambil daftar kategori buatan yang tersimpan di Local Storage
    const saved = localStorage.getItem(CATEGORY_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read saved categories:", error);
    return [];
  }
}

function saveCustomCategories() {
  // Simpan daftar kategori buatan ke Local Storage
  localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(customCategories));
}

function getAllCategories() {
  // Gabungkan kategori bawaan + kategori buatan jadi satu daftar
  return DEFAULT_CATEGORIES.concat(customCategories);
}

function colorForCategory(name) {
  // Kalau kategori bawaan, langsung pakai warna yang udah ditentukan
  if (categoryColors[name]) {
    return categoryColors[name];
  }
  // Kategori buatan dikasih warna tetap, dihitung dari huruf-huruf namanya
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return extraColorPalette[hash % extraColorPalette.length];
}

function renderCategoryOptions() {
  // Simpan dulu kategori yang lagi dipilih, biar nggak ke-reset
  const previouslySelected = categoryInput.value;

  // Kosongkan dropdown, lalu isi lagi dari awal
  categoryInput.replaceChildren();

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Choose a category";
  categoryInput.appendChild(placeholder);

  // Masukkan semua kategori (bawaan + buatan) ke dropdown
  getAllCategories().forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categoryInput.appendChild(option);
  });

  // Kembalikan pilihan lama kalau kategorinya masih ada
  if (previouslySelected && getAllCategories().indexOf(previouslySelected) !== -1) {
    categoryInput.value = previouslySelected;
  }
}

function renderCustomCategoryTags() {
  // Bersihkan area tag dulu
  customCategoryList.replaceChildren();

  // Kalau belum ada kategori buatan, tampilkan tulisan kosong
  if (customCategories.length === 0) {
    const hint = document.createElement("p");
    hint.className = "empty-state";
    hint.style.padding = "6px 0 0";
    hint.textContent = "No custom categories yet. Default categories: Food, Transport, Fun.";
    customCategoryList.appendChild(hint);
    return;
  }

  // Tampilkan tiap kategori buatan sebagai tag kecil dengan tombol hapus
  customCategories.forEach(function (name) {
    const tag = document.createElement("span");
    tag.className = "custom-category-tag";

    const dot = document.createElement("span");
    dot.className = "tag-dot";
    dot.style.backgroundColor = colorForCategory(name);

    const label = document.createElement("span");
    label.textContent = name;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "tag-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove category " + name);
    remove.addEventListener("click", function () {
      removeCustomCategory(name);
    });

    tag.append(dot, label, remove);
    customCategoryList.appendChild(tag);
  });
}

function showCategoryMessage(text, isError) {
  // Tampilkan pesan sukses (hijau) atau pesan error (merah)
  categoryMessage.textContent = text;
  categoryMessage.style.color = isError ? "#d84a43" : "#168454";
}

function normalizeCategoryName(value) {
  // Rapikan spasi: buang spasi di awal/akhir dan spasi dobel jadi satu
  return value.trim().replace(/\s+/g, " ");
}

function addCustomCategory() {
  const rawName = normalizeCategoryName(newCategoryInput.value);
  // Fungsi buat ngecek apakah nama kategori udah pernah dipakai (huruf besar/kecil dianggap sama)
  const exists = function (candidate) {
    return (
      getAllCategories().some(function (name) {
        return name.toLowerCase() === candidate.toLowerCase();
      })
    );
  };

  // Nama nggak boleh kosong
  if (!rawName) {
    showCategoryMessage("Category name cannot be empty.", true);
    return;
  }

  // Nama nggak boleh sama dengan kategori yang udah ada
  if (exists(rawName)) {
    showCategoryMessage('Category "' + rawName + '" already exists.', true);
    return;
  }

  // Simpan kategori baru, lalu tampilkan ulang dropdown dan tag
  customCategories.push(rawName);
  saveCustomCategories();
  renderCategoryOptions();
  renderCustomCategoryTags();

  // Langsung pilih kategori baru biar gampang dipakai
  categoryInput.value = rawName;

  newCategoryInput.value = "";
  newCategoryInput.focus();
  showCategoryMessage('Category "' + rawName + '" added!', false);
}

function removeCustomCategory(name) {
  // Nggak boleh hapus kategori kalau masih dipakai transaksi
  const inUse = transactions.some(function (transaction) {
    return transaction.category === name;
  });

  if (inUse) {
    showCategoryMessage(
      'Cannot remove "' + name + '" — it is used by existing transactions.',
      true
    );
    return;
  }

  // Buang kategori dari daftar, lalu simpan dan tampilkan ulang
  customCategories = customCategories.filter(function (category) {
    return category !== name;
  });

  saveCustomCategories();
  renderCategoryOptions();
  renderCustomCategoryTags();
  showCategoryMessage('Category "' + name + '" removed.', false);
}

addCategoryBtn.addEventListener("click", addCustomCategory);

newCategoryInput.addEventListener("keydown", function (event) {
  // Biar bisa tambah kategori dengan tombol Enter juga
  if (event.key === "Enter") {
    event.preventDefault();
    addCustomCategory();
  }
});

// ================================
// URUTKAN TRANSAKSI (SORT)
// ================================

function loadSortPreference() {
  try {
    // Ambil pilihan urutan yang terakhir dipakai, kalau belum ada pakai "default"
    return localStorage.getItem(SORT_STORAGE_KEY) || "default";
  } catch (error) {
    return "default";
  }
}

function saveSortPreference(value) {
  try {
    // Simpan pilihan urutan biar nggak hilang pas halaman di-refresh
    localStorage.setItem(SORT_STORAGE_KEY, value);
  } catch (error) {
    console.error("Could not save sort preference:", error);
  }
}

function getSortedTransactions() {
  // Kerjakan di salinan data, biar urutan asli transaksinya tetap aman
  const copy = transactions.slice();

  switch (currentSort) {
    case "amount-asc":
      // Dari nominal paling kecil ke paling besar
      copy.sort(function (a, b) {
        return a.amount - b.amount;
      });
      break;
    case "amount-desc":
      // Dari nominal paling besar ke paling kecil
      copy.sort(function (a, b) {
        return b.amount - a.amount;
      });
      break;
    case "category-az":
      // Urut nama kategori dari A sampai Z
      copy.sort(function (a, b) {
        return a.category.localeCompare(b.category, "en", {
          sensitivity: "base"
        });
      });
      break;
    case "default":
    default:
      // Paling baru di atas, sama seperti tampilan biasa
      copy.reverse();
      break;
  }

  return copy;
}

sortSelect.addEventListener("change", function () {
  // Setiap user ganti pilihan sort, tampilkan ulang daftar transaksinya
  currentSort = sortSelect.value;
  saveSortPreference(currentSort);
  renderTransactions();
});

// ================================
// TRANSAKSI (fitur lama, tetap jalan)
// ================================

function loadTransactions() {
  try {
    // Ambil data transaksi yang tersimpan di Local Storage
    const savedData = localStorage.getItem(STORAGE_KEY);
    return savedData ? JSON.parse(savedData) : [];
  } catch (error) {
    console.error("Could not read saved transactions:", error);
    return [];
  }
}

function saveTransactions() {
  // Simpan semua transaksi ke Local Storage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatMoney(value) {
  // Ubah angka jadi format uang, contoh: 12.5 -> $12.50
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = itemNameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  // Validasi: nama nggak boleh kosong, angka harus lebih dari 0, kategori wajib dipilih
  if (!name || !Number.isFinite(amount) || amount <= 0 || !category) {
    formMessage.textContent = "Please complete all fields with a valid amount.";
    formMessage.style.color = "#d84a43";
    return;
  }

  // Data transaksi baru. id dibuat unik biar nggak kembar saat dihapus
  const newTransaction = {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
    name: name,
    amount: amount,
    category: category
  };

  transactions.push(newTransaction);
  saveTransactions();
  renderApp();

  form.reset();
  // Setelah reset, kembalikan kategori yang tadi dipilih (karena masih valid)
  categoryInput.value = category;

  formMessage.textContent = "Transaction added successfully!";
  formMessage.style.color = "#168454";
  itemNameInput.focus();
});

function deleteTransaction(id) {
  // Saring transaksi, buang yang id-nya sama dengan yang diklik
  transactions = transactions.filter(function (transaction) {
    return transaction.id !== id;
  });

  saveTransactions();
  renderApp();
  formMessage.textContent = "Transaction deleted.";
  formMessage.style.color = "#168454";
}

function renderTransactions() {
  // Bersihkan daftar dulu biar nggak dobel
  transactionList.replaceChildren();

  // Hitung jumlah transaksi untuk badge kecil
  transactionCount.textContent =
    transactions.length + (transactions.length === 1 ? " item" : " items");

  // Kalau nggak ada transaksi, tampilkan tulisan kosong
  if (transactions.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No transactions yet. Add your first one above.";
    transactionList.appendChild(emptyMessage);
    return;
  }

  // Ambil transaksi sesuai urutan yang dipilih user
  const rows = getSortedTransactions();

  // Tampilkan tiap transaksi sebagai baris di daftar
  rows.forEach(function (transaction) {
    const row = document.createElement("article");
    row.className = "transaction-item";

    const info = document.createElement("div");
    info.className = "transaction-info";

    const name = document.createElement("div");
    name.className = "transaction-name";
    name.textContent = transaction.name;

    const category = document.createElement("div");
    category.className = "transaction-category";
    category.textContent = transaction.category;

    info.append(name, category);

    const right = document.createElement("div");
    right.className = "transaction-right";

    const amount = document.createElement("span");
    amount.className = "transaction-amount";
    amount.textContent = formatMoney(transaction.amount);

    // Tombol hapus, terhubung ke fungsi deleteTransaction lewat id
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + transaction.name);
    deleteButton.addEventListener("click", function () {
      deleteTransaction(transaction.id);
    });

    right.append(amount, deleteButton);
    row.append(info, right);
    transactionList.appendChild(row);
  });
}

function renderBalance() {
  // Jumlahkan semua nominal transaksi jadi total balance
  const balance = transactions.reduce(function (total, transaction) {
    return total + transaction.amount;
  }, 0);

  totalBalance.textContent = formatMoney(balance);
}

function renderChart() {
  // Siapkan wadah total per kategori, termasuk kategori buatan
  const totals = {};
  getAllCategories().forEach(function (name) {
    totals[name] = 0;
  });

  // Kategori lama yang udah dihapus tapi masih dipakai transaksi tetap dihitung biar datanya nggak hilang
  transactions.forEach(function (transaction) {
    if (!Object.prototype.hasOwnProperty.call(totals, transaction.category)) {
      totals[transaction.category] = 0;
    }
    totals[transaction.category] += transaction.amount;
  });

  // Total semua kategori buat hitung persentase
  const total = Object.values(totals).reduce(function (sum, value) {
    return sum + value;
  }, 0);

  chartLegend.replaceChildren();

  // Kalau totalnya nol, tampilkan tulisan kosong dan selesai
  if (total === 0) {
    pieChart.style.background = "";
    chartEmpty.hidden = false;
    return;
  }

  chartEmpty.hidden = true;

  let currentAngle = 0;
  const gradientParts = [];

  // Buat tiap irisan pie chart berdasarkan persentase tiap kategori
  Object.entries(totals).forEach(function (entry) {
    const category = entry[0];
    const amount = entry[1];
    if (amount <= 0) return;

    const color = colorForCategory(category);

    const angle = (amount / total) * 360;
    const nextAngle = currentAngle + angle;

    gradientParts.push(
      color + " " + currentAngle + "deg " + nextAngle + "deg"
    );

    currentAngle = nextAngle;

    // Baris legend (keterangan) di bawah chart: warna, nama, jumlah, persen
    const row = document.createElement("div");
    row.className = "legend-row";

    const label = document.createElement("span");
    label.className = "legend-label";

    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.style.backgroundColor = color;

    const categoryName = document.createElement("span");
    categoryName.textContent = category;

    label.append(dot, categoryName);

    const value = document.createElement("span");
    value.className = "legend-value";
    const percentage = ((amount / total) * 100).toFixed(1);
    value.textContent = formatMoney(amount) + " (" + percentage + "%)";

    row.append(label, value);
    chartLegend.appendChild(row);
  });

  // Pasang gradien melingkar (conic-gradient) jadi pie chart
  pieChart.style.background = "conic-gradient(" + gradientParts.join(", ") + ")";
}

function renderApp() {
  // Tampilkan ulang semua bagian: balance, daftar, dan chart
  renderBalance();
  renderTransactions();
  renderChart();
}

// ================================
// JALANKAN SAAT HALAMAN DIBUKA
// ================================

// Pasang tema yang tersimpan, isi dropdown kategori, dan tampilkan semua data
applyTheme(loadTheme());
renderCategoryOptions();
renderCustomCategoryTags();
sortSelect.value = currentSort;
renderApp();
