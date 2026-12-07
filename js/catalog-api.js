const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

function setStatus(state, message) {
  if (!catalogStatus) return;
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "empty" };
  }
  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }
  return { label: "Tersedia", className: "" };
}

function createProductCard(product) {
  const column = document.createElement("article");
  column.classList.add("col-md-6", "col-lg-4");

  const card = document.createElement("div");
  card.classList.add("card", "js-product-card", "h-100", "shadow-sm");

  const body = document.createElement("div");
  body.classList.add("card-body", "d-flex", "flex-column", "gap-2");

  if (product.featured) {
    const badge = document.createElement("span");
    badge.classList.add("badge", "text-bg-warning", "align-self-start");
    badge.textContent = "Unggulan";
    body.append(badge);
  }

  const title = document.createElement("h3");
  title.classList.add("h5", "card-title", "mb-0");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note", "mb-0");
  category.textContent = product.category;

  const desc = document.createElement("p");
  desc.classList.add("card-text", "mb-0");
  desc.textContent = product.description ?? "";

  const price = document.createElement("p");
  price.classList.add("price", "mb-0");
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("span");
  const infoStok = statusStok(product.stock);
  stock.classList.add("stock-badge");
  if (infoStok.className) {
    stock.classList.add(infoStok.className);
  }
  stock.textContent = `${infoStok.label} (${product.stock})`;

  const hideButton = document.createElement("button");
  hideButton.type = "button";
  hideButton.classList.add("btn", "btn-outline-secondary", "mt-auto", "align-self-start");
  hideButton.textContent = "Sembunyikan";
  hideButton.addEventListener("click", () => {
    column.remove();
    if (produkRingkasan) {
      produkRingkasan.textContent = "Satu kartu disembunyikan dari tampilan sementara.";
    }
  });

  body.append(title, category, desc, price, stock, hideButton);
  card.append(body);
  column.append(card);
  return column;
}

function createEmptyState(category) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("col-12");

  const empty = document.createElement("p");
  empty.classList.add("empty-state", "mb-0");
  empty.style.padding = "1rem";
  empty.style.border = "1px dashed #94a3b8";
  empty.style.borderRadius = "1rem";
  empty.style.textAlign = "center";
  empty.textContent = `Belum ada produk pada kategori ${category}.`;

  wrapper.append(empty);
  return wrapper;
}

function updateFeaturedSummary(allProducts) {
  if (!produkUnggulan) return;
  const featuredItems = allProducts.filter((item) => item.featured);
  if (featuredItems.length === 0) {
    produkUnggulan.textContent = "Tidak ada produk unggulan.";
    return;
  }
  produkUnggulan.textContent = `Produk unggulan: ${featuredItems.map((item) => item.name).join(", ")}.`;
}

function renderProducts(items) {
  if (!produkGrid) return;
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState(activeCategory));
    if (produkRingkasan) {
      produkRingkasan.textContent = "0 produk ditemukan.";
    }
    setStatus("success", `Request berhasil, tetapi tidak ada produk pada kategori ${activeCategory}.`);
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  if (produkRingkasan) {
    produkRingkasan.textContent = `${items.length} dari ${products.length} produk ditampilkan.`;
  }
  setStatus("success", `${products.length} produk berhasil dimuat dari JSON.`);
}

function applyFilter(category) {
  activeCategory = category;
  const filtered =
    category === "Semua"
      ? products
      : products.filter((product) => product.category === category);
  renderProducts(filtered);
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk dari data/products.json...");
    if (produkGrid) {
      produkGrid.replaceChildren();
    }

    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const parsedData = await response.json();
    if (!Array.isArray(parsedData)) {
      throw new Error("Format JSON harus berupa array produk.");
    }

    products = parsedData;
    updateFeaturedSummary(products);
    applyFilter(activeCategory);
  } catch (error) {
    if (produkGrid) {
      produkGrid.replaceChildren();
    }
    if (produkRingkasan) {
      produkRingkasan.textContent = "Data produk gagal dimuat.";
    }
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

loadProducts();