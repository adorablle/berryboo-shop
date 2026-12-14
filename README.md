# Berryboo — Fresh Fruit Market

Website toko buah statis menggunakan HTML, CSS, dan JavaScript murni.

## Cara menjalankan
1. Ekstrak folder `berryboo`.
2. Buka folder tersebut di Visual Studio Code.
3. Buka `index.html` dengan Google Chrome, atau gunakan ekstensi Live Server di VS Code.
4. Internet diperlukan untuk Google Fonts dan foto produk dari Unsplash.

## Halaman
- `index.html` — Home
- `shop.html` — katalog produk + pencarian + filter kategori
- `categories.html` — daftar kategori
- `about.html` — profil Berryboo
- `journal.html` — artikel/inspirasi
- `contact.html` — kontak
- `cart.html` — keranjang belanja
- `checkout.html` — form checkout
- `success.html` — informasi setelah diarahkan ke WhatsApp

## Fitur
- Responsive untuk laptop dan HP.
- Add to Bag, ubah jumlah, hapus produk.
- Keranjang tersimpan di LocalStorage browser.
- Pencarian produk dan filter kategori.
- Checkout menampilkan struk pembelian (dengan animasi cetak) SEBELUM konfirmasi; WhatsApp baru terbuka setelah pelanggan menekan "Confirm & send to WhatsApp". Keranjang baru dikosongkan setelah konfirmasi.
- Nomor WhatsApp toko sudah diatur ke `+62 812-3089-4442`.
- Metode pembayaran: Transfer Bank / E-Wallet dan COD.
- Mata uang: IDR.

## Mengubah nomor WhatsApp
Buka `js/main.js`, cari:
`const phone="6281230894442";`
Ganti dengan nomor tujuan dalam format internasional tanpa tanda plus, spasi, atau angka 0 di depan.

## Mengubah produk dan harga
Edit array `PRODUCTS` di `js/products.js`. Harga ditulis sebagai angka Rupiah tanpa titik. Contoh `price:38000`.

## Catatan transaksi
Ini adalah simulasi toko online front-end. Tombol checkout membuka WhatsApp dengan ringkasan pesanan. Pelanggan tetap harus menekan tombol Send di WhatsApp. Konfirmasi pesanan, ongkir, ketersediaan produk, dan detail pembayaran dilakukan oleh admin melalui chat. Belum ada payment gateway, database, atau dashboard admin.

## Foto produk
Foto produk menggunakan URL foto dari Unsplash. Pastikan memeriksa ketentuan lisensi dan ketersediaan foto sebelum website dipublikasikan untuk penggunaan komersial.

## Footer update
All pages now share a fuller footer with a Berryboo introduction, online-store location information, social media section, and a direct WhatsApp order/contact link.
The physical store address and official social media usernames were not provided, so the footer uses general online-store wording and a clearly marked reminder to add the official account links.

- Store location displayed in the footer: Sukoharjo, Central Java, Indonesia.


## Berryboo contact details
- Store location: Sukoharjo, Central Java, Indonesia.
- Instagram: @berryboosite
- Facebook: berryboo
- TikTok: @berryboofruit
- WhatsApp orders: 0812-3089-4442

## Search fix
The Shop page markup now matches the category-tab/search logic in `js/main.js`. Search listens to typing and filters products by product name, category, and description. It also displays a helpful no-results message and updates the matching-results count.


## Typography update
Font sizes have been adjusted consistently across the website for easier reading on desktop and mobile. Body copy and footer text are larger, navigation and form controls are clearer, and product names/prices have stronger hierarchy while preserving the Berryboo pink-cream visual style.

## Revision v4
- **Home video:** the harvest video now autoplays (muted, looped, `playsinline`) using the YouTube IFrame API in `js/video.js`. It plays only while visible on screen and pauses when scrolled away. A "Sound on/off" button was added. Browsers block autoplay with sound, so the video starts muted by design.
- **About Us:** expanded with the Berryboo story, values, product collections, a 4-step "how it works" section, and a call to action.
- **Journal:** rebuilt with 6 articles (`js/journal.js`), topic filter, featured article, local images (no more broken Unsplash links), and a full in-page article reader with deep links (e.g. `journal.html#fruit-bowl`).

## Revision v5
- **Fonts:** every font size in `css/style.css` was increased (small text +4px, body text +3px, headings about +10%), including mobile styles.
- **Page-base ornaments:** soft berry/leaf/heart pattern on the page background (`assets/ornaments/pattern.svg`), plus a scalloped edge, faded fruit backdrop, and a row of strawberries along the bottom of the footer.
- **Home video:** the YouTube embed was replaced with a native `<video>` that autoplays muted, loops, and plays as soon as the page loads (`js/video.js`). Source: "Picking Ripe Strawberry in Lush Greenery" by Eleonora Vokueva on Pexels (free licence).
  For the most reliable playback, download the video, compress it (e.g. 1080p, under ~8 MB) and save it as `assets/video/harvest.mp4`. The page tries that local file first and falls back to the Pexels link.

## Revision v8
- **Bag icon:** the header "Bag" link now has a shopping-basket icon (inline SVG, follows the link colour and lifts slightly on hover) next to the label and item count, on every page.

- **Promos:**
  - New page `promo.html` ("Promo" link in the header, "Promos & offers" in the footer) and a "Berryboo promos" section on the home page.
  - Sale prices: add `oldPrice` to a product in `js/products.js` and it shows a discount badge and a struck-through price (`price` is the sale price used in the bag).
  - Promo codes in the bag: edit `PROMO_CODES` in `js/products.js` (currently `BERRY10` = 10% off from Rp50.000, `FIRSTFRUIT` = Rp15.000 off from Rp100.000). The discount shows in the bag, checkout and the WhatsApp order message.
  - Free delivery above Rp160.000: edit `FREE_DELIVERY_MIN`. The bag shows a progress bar toward it.
  - The sale prices and codes are examples. Change them to your real promos.
  - The navigation now collapses into the menu button below 1080px to fit the extra link.

## Revision v7 — Logo
- New Berryboo logo (a soft pink strawberry mark with an italic serif wordmark) in `assets/logo/`: `berryboo-logo.svg` (horizontal), `berryboo-logo-dark.svg`, `berryboo-mark.svg`, `favicon.svg`, plus PNG versions. Text is converted to outlines, so it needs no font.
- Header and footer on every page now use the logo image; favicon added to every page.

## Revision v6
- **Journal topic buttons:** the selected topic is now filled pink with a check mark and white text.
- **Home video:** now full-width below the text (about twice as large).
- **Weight labels (e.g. "250 g"):** larger pill-style label on every product card; cart and checkout sizes also enlarged.
- **Best Sellers:** new page `bestsellers.html` plus a "Best Sellers" link in the header (and footer) on every page. Edit the ranking in `BEST_SELLERS` at the bottom of `js/products.js`.
- Shop category tabs now wrap to a second line instead of being cut off; navigation collapses into the menu button below 820px.

## Animasi
- `css/animations.css` + `js/animations.js` (sudah terpasang di semua halaman).
- Transisi pindah halaman: fade lembut (tanpa tirai/zoom/putaran).
- Saat scroll: section, kartu produk, promo, artikel, footer muncul bertahap (fade + slide). Ada progress bar tipis di atas dan header yang mengecil.
- Gerakan dibuat kecil dan pelan (naik 16px, durasi 1 detik) supaya nyaman dilihat.
- Otomatis mati jika perangkat memakai pengaturan "reduce motion".
- Untuk menonaktifkan semuanya: hapus 3 baris yang menyebut `animations` di bagian <head> tiap file .html.

## Struk pembelian
- Saat checkout, pesan WhatsApp berisi struk lengkap: nomor order, tanggal/jam, data pelanggan, rincian item, subtotal, promo, total, metode bayar, dan catatan.
- Halaman `success.html` menampilkan struk yang sama dengan tombol Print / Save as PDF dan kirim ulang ke WhatsApp.
- Logika struk ada di `js/main.js` (fungsi `buildReceipt`, `receiptText`, `renderReceipt`).
