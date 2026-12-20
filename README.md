# Website Profil UMKM - Kopi Nusa

Website statis untuk memperkenalkan profil, produk, galeri, dan kontak UMKM Kopi Nusa di Pekalongan.

## Fitur
- Halaman beranda (`index.html`), tentang kami (`tentang.html`), produk (`produk.html`), galeri (`galeri.html`), dan kontak (`kontak.html`).
- HTML semantik, skip link, serta navigasi keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`).
- CSS responsif dengan custom properties (`css/style.css`) dan integrasi Bootstrap 5 + Bootstrap Icons pada katalog/FAQ.
- JavaScript untuk validasi form, penyimpanan preferensi non-sensitif di `localStorage`, dan katalog dinamis berbasis `fetch` (`data/products.json`) dengan filter kategori.

## Struktur Folder
- `index.html`
- `tentang.html`
- `produk.html`
- `galeri.html`
- `kontak.html`
- `css/style.css`
- `js/app.js`
- `js/script.js`
- `js/form.js`
- `js/catalog-api.js`
- `data/products.json`
- `gallery/` (aset gambar dan audio)

## Cara Menjalankan
1. Buka folder proyek di VS Code.
2. Jalankan menggunakan Live Server atau server statis lokal (wajib HTTP agar `fetch("data/products.json")` berjalan).
3. Buka `index.html` melalui browser.

## Live URL
https://farrelfthnan.github.io/website-umkm/

## Catatan Quality Assurance
- Console: tidak ada error dari kode proyek (verifikasi ulang setelah perbaikan path aset/script).
- Network: `index.html`, `css/style.css`, JS, `data/products.json`, dan aset media termuat (status 200).
- Responsive & Keyboard: dicek di viewport mobile, tablet, dan desktop serta navigasi keyboard.
- Lighthouse: isi skor aktual Accessibility, Performance, SEO, dan Best Practices setelah audit di Chrome DevTools.
