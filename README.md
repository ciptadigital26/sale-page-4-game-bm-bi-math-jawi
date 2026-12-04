# Cipta Digital — Sales Page Edu Game Collection

Laman jualan rasmi **CIPTA DIGITAL EDU GAME COLLECTION** (Darjah 1, 2 & 3), lengkap dengan troli, checkout yang merekod pesanan, **bayaran melalui WhatsApp**, pengesahan bayaran oleh admin, penghantaran akses automatik, dan Admin Dashboard.

> *“Teknologi Kreatif, Pembelajaran Lebih Interaktif.”*

**Teknologi:** React 18 + Vite 6 · Tailwind CSS 3 · Supabase (pangkalan data, log masuk admin, storan gambar) · Fungsi serverless Vercel (`/api`) · WhatsApp (bayaran) · Resend (e-mel, opsyenal)

---

## Kandungan

1. [Ciri-ciri](#1-ciri-ciri)
2. [Cara menjalankan projek](#2-cara-menjalankan-projek)
3. [Cara menukar harga produk](#3-cara-menukar-harga-produk)
4. [Cara memasukkan pautan game](#4-cara-memasukkan-pautan-game)
5. [Cara menghubungkan Supabase](#5-cara-menghubungkan-supabase)
6. [Bayaran melalui WhatsApp](#6-bayaran-melalui-whatsapp)
7. [Penghantaran e-mel automatik](#7-penghantaran-e-mel-automatik-opsyenal)
8. [Cara deploy ke Vercel](#8-cara-deploy-ke-vercel)
9. [Analytics (Google Analytics & Facebook Pixel)](#9-analytics)
10. [Keselamatan](#10-keselamatan)
11. [Senarai semak sebelum pelancaran](#11-senarai-semak-sebelum-pelancaran)
12. [Struktur projek & mengembangkan marketplace](#12-struktur-projek--mengembangkan-marketplace)

---

## 1. Ciri-ciri

**Laman jualan (mobile-first)**
- Hero dengan mockup komputer, tablet dan telefon yang memaparkan game, objek terapung beranimasi ringan.
- 4 kad produk (BM, BI, Matematik, Jawi) dengan harga, level, ciri, butang beli, troli dan demo.
- Seksyen **Pakej Combo 4 + 1 FREE** dengan kotak game 3D, bonus **Haiwan Manjaku**. Harga asal dan penjimatan dikira automatik daripada harga produk.
- **Demo Level 1 yang berfungsi** (5 soalan setiap subjek, markah, bintang, syiling), atau pautan demo luaran yang ditetapkan oleh admin.
- Kelebihan, Cara Pembelian, Testimoni (placeholder jika tiada testimoni sebenar), FAQ accordion, dan footer.
- Bar "BELI COMBO" melekit di bawah skrin telefon, serta cadangan naik taraf ke Combo dalam troli.
- Scroll reveal & animasi mikro. Semua animasi dimatikan untuk pengguna yang memilih *reduced motion*.

**Pembelian**
- Troli (disimpan dalam pelayar), "Beli Terus", checkout dengan validasi nama, e-mel dan telefon Malaysia, serta persetujuan Terma & Refund.
- **Bayaran melalui WhatsApp** (lalai: +60 11-5823 6782) di 3 tempat strategik: (1) butang akhir checkout → halaman pesanan dengan butang **BAYAR MELALUI WHATSAPP** (mesej lengkap: No. Rujukan, produk, jumlah, maklumat pembeli); (2) butang **BAYAR TERUS VIA WHATSAPP** dalam kad harga Combo; (3) butang WhatsApp terapung di semua halaman awam.
- Halaman **Pesanan Diterima** (`/pesanan`). Status DIBAYAR hanya ditetapkan oleh admin selepas wang disahkan masuk — tiada simulasi bayaran.
- Pautan game **hanya untuk produk yang dibeli**. Pembeli Combo turut menerima game bonus.
- Halaman **Semak Pembelian** (No. Rujukan + e-mel).

**Admin Dashboard** (`/admin`, log masuk Supabase)
- Ringkasan jualan + senarai semak pelancaran.
- Produk: tambah, edit nama, harga, gambar (URL atau muat naik), penerangan, ciri, pautan game, pautan demo, aktif/nyahaktif, susunan, padam.
- Combo: aktif/sembunyi, harga biasa, **harga promosi (dipaparkan hanya apabila diaktifkan)**, game yang termasuk, game bonus, senarai haiwan.
- Pesanan: cari, tapis status, eksport CSV, "WhatsApp Pembeli", **"Tandakan Dibayar"** (hantar akses automatik), "Batal", "Hantar Semula Akses".
- FAQ (tambah, edit, susun, sembunyi, tanda "perlu disemak"), Testimoni (wajib ada kebenaran pelanggan), Hubungan & media sosial, halaman Tentang/Privasi/Terma/Refund.

---

## 2. Cara menjalankan projek

Keperluan: **Node.js 18+**.

```bash
npm install
```

```bash
npm run dev
```

Buka http://localhost:5173. Perintah `npm run dev` turut menjalankan fungsi `/api` (melalui plugin dalam `vite.config.js`), jadi aliran checkout boleh diuji tanpa `vercel dev`.

**Tanpa sebarang konfigurasi**, laman dipaparkan dengan data awal daripada `shared/defaults.js`:
- Checkout tetap berfungsi: pesanan dihantar terus ke WhatsApp dengan No. Rujukan sementara (pesanan tidak direkod dalam pangkalan data sehingga Supabase disambungkan). **Tiada simulasi bayaran.**
- `/admin` menawarkan **Mod Pratonton Tempatan** (hanya semasa `npm run dev`). Semua suntingan disimpan dalam pelayar anda sahaja, supaya anda boleh mencuba dashboard sebelum menyambung Supabase.

Perintah lain:

```bash
npm test
```

```bash
npm run build
```

```bash
npm run seed:sql
```

- `npm test` menjalankan ujian logik harga & pengesahan bayaran (semua ujian dalam `tests/`).
- `npm run build` menghasilkan build production dalam `dist/`.
- `npm run seed:sql` menjana semula `supabase/seed.sql` daripada `shared/defaults.js`.

---

## 3. Cara menukar harga produk

**Selepas Supabase disambungkan (cara biasa, tanpa kod):**
1. Buka `https://domain-anda/admin` dan log masuk.
2. **Produk & Harga** → klik produk → ubah **Harga (RM)** → **Simpan**.
3. **Combo & Promosi** untuk harga Combo:
   - **Harga Combo Biasa**: RM89.00.
   - **Harga Promosi**: RM49.90. Hidupkan suis **Harga Promosi Pengenalan** untuk memaparkan dan mengenakannya. Matikan untuk kembali ke harga biasa.
   - "Harga asal" (RM156.00) dan "Penjimatan" (RM67.00) dikira automatik daripada harga game yang termasuk.

Harga **sentiasa dikira semula di server** semasa checkout, jadi harga yang diubah di pelayar pelanggan tidak memberi kesan.

**Data awal (sebelum Supabase):** ubah `shared/defaults.js`, kemudian jalankan `npm run seed:sql` jika mahu menjana semula fail seed.

---

## 4. Cara memasukkan pautan game

1. Admin → **Produk & Harga** → klik produk.
2. Isi **🔒 Pautan Game Penuh (rahsia)**, contohnya `https://play.domain-anda.my/game/bahasa-melayu`.
3. Ulang untuk **Haiwan Manjaku** (produk jenis *Bonus*). Pautan ini diberikan kepada pembeli Combo.
4. **Simpan**.

Pautan disimpan dalam jadual `product_links` yang **tidak boleh dibaca oleh orang awam** (RLS). Pautan hanya dipaparkan di halaman status / Semak Pembelian dan dalam e-mel **selepas bayaran disahkan**, dan hanya untuk produk yang dibeli.

> ⚠️ Pautan game yang dikongsi boleh diedarkan semula oleh pembeli. Untuk perlindungan lebih kukuh, gunakan pautan yang memerlukan log masuk/kod akses di platform game anda.

**Pautan demo:** isi **Pautan Demo** untuk menggunakan demo luaran. Kosongkan untuk menggunakan demo Level 1 terbina dalam (soalan dalam `src/data/demoQuestions.js`). Matikan suis **Butang Demo** untuk menyembunyikan demo.

**Gambar produk:** tampal URL gambar atau klik **Muat Naik** (disimpan dalam Supabase Storage, bucket `media`). Jika kosong, ilustrasi lalai dipaparkan.

---

## 5. Cara menghubungkan Supabase

1. Cipta projek di https://supabase.com (pilih rantau **Singapore** untuk kelajuan di Malaysia).
2. **SQL Editor** → tampal dan jalankan kandungan `supabase/schema.sql` (jadual, RLS, bucket storan).
3. **SQL Editor** → jalankan `supabase/seed.sql` (produk, harga, Combo, FAQ awal).
4. **Authentication → Users → Add user**: cipta akaun admin (e-mel + kata laluan yang kuat).
5. **SQL Editor** → jadikan akaun itu admin:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'admin@domain-anda.my';
   ```
6. **Authentication → Sign In / Providers**: matikan *Allow new users to sign up* supaya orang awam tidak boleh mendaftar.
7. **Project Settings → API**: salin nilai ke fail `.env` (salin daripada `.env.example`):
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...            # kunci "anon / public"
   SUPABASE_URL=https://xxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=eyJ...         # kunci "service_role" — RAHSIA, server sahaja
   ```
8. Mulakan semula `npm run dev`. Laman kini membaca data daripada Supabase, dan `/admin` meminta log masuk.

| Jadual | Kegunaan | Akses awam |
|---|---|---|
| `products` | Produk & harga | Baca sahaja |
| `product_links` | Pautan game penuh | **Tiada** |
| `settings` | Combo, hubungan, halaman polisi | Baca sahaja |
| `faqs`, `testimonials` | Kandungan | Baca yang aktif sahaja |
| `orders` | Pesanan & status bayaran | **Tiada** (admin baca; server tulis) |
| `admins` | Senarai pentadbir | Tiada |

---

## 6. Bayaran melalui WhatsApp

### Aliran pembayaran

```
Pelanggan ─► /checkout ─► POST /api/checkout
                            • validasi borang
                            • kira harga di server (daripada Supabase)
                            • simpan pesanan (status PENDING) ─► No. Rujukan
          ─► /pesanan?ref=…&t=…  ─► butang "BAYAR MELALUI WHATSAPP"
                            • mesej automatik: No. Rujukan, produk, jumlah, nama, e-mel, telefon
Pelanggan ⇄ Admin di WhatsApp (maklumat akaun, resit)
Admin sahkan WANG TELAH MASUK ─► Admin → Pesanan → "Tandakan Dibayar"
                            • PENDING → PAID (sekali sahaja, kemas kini bersyarat)
                            • e-mel pautan akses dihantar (jika Resend dikonfigurasi)
                            • pautan akses kelihatan di /pesanan & Semak Pembelian
```

### Menukar nombor WhatsApp

- **Dengan Supabase:** Admin → **Hubungan & Halaman** → *Nombor WhatsApp* (format `601158236782`, tanpa `+`).
- **Nombor lalai** (digunakan jika medan admin kosong): `contact.whatsapp` dalam `shared/defaults.js`.

> **Pemasangan sedia ada:** jika anda sudah menjalankan `seed.sql` versi lama, nombor dalam pangkalan data mungkin kosong — laman akan menggunakan nombor lalai, tetapi sebaiknya isikan di Admin. Jalankan semula `supabase/schema.sql` untuk menambah lajur `payment_note`.

### Tip keselamatan bayaran manual

- Tekan **Tandakan Dibayar** hanya selepas wang **benar-benar masuk** dalam akaun — tangkap layar resit boleh dipalsukan.
- Semak jumlah dan No. Rujukan dalam mesej WhatsApp sepadan dengan pesanan di Admin (harga sentiasa dikira semula oleh server).
- Jangan sesekali meminta kata laluan perbankan, nombor kad atau TAC daripada pelanggan.

**Mahu gerbang pembayaran automatik kemudian?** Tambah fungsi pembuatan bil dalam `api/checkout.js` dan webhook yang memanggil `markPaid()` dalam `api/_lib/orders.js` selepas mengesahkan transaksi dengan API gateway.

---

## 7. Penghantaran e-mel automatik (opsyenal)

Selepas bayaran disahkan, sistem menghantar e-mel mengandungi pautan akses melalui [Resend](https://resend.com):

1. Daftar Resend dan sahkan domain anda (rekod DNS).
2. Tetapkan:
   ```
   RESEND_API_KEY=re_...
   EMAIL_FROM="Cipta Digital <noreply@domain-anda.my>"
   ```

Tanpa konfigurasi ini, pautan akses **tetap dipaparkan** di halaman Pesanan dan Semak Pembelian (anda juga boleh menghantar pautan status kepada pembeli melalui WhatsApp). Status penghantaran pesanan akan ditanda `EMAIL_NOT_CONFIGURED`, dan admin boleh klik **Hantar Semula Akses** selepas e-mel dikonfigurasi.

Mesej WhatsApp tidak dihantar secara automatik oleh server (memerlukan WhatsApp Business API berbayar); admin membalas pembeli terus dari WhatsApp.

---

## 7b. Laman statik di GitHub Pages (satu fail HTML)

Untuk menyiarkan laman jualan **tanpa server** (percuma di GitHub Pages):

```bash
npm run build:github
```

Ini menghasilkan **`docs/index.html`** — satu fail sahaja (JS, CSS, gambar testimoni & ikon disatukan, ~1 MB).

1. Push projek ini ke repositori GitHub (folder `docs/` termasuk).
2. **Settings → Pages → Source: Deploy from a branch → `main` / `/docs` → Save**.
3. Laman tersedia di `https://NAMA-ANDA.github.io/cipta-digital/` dalam 1–2 minit.

Dalam mod statik: semua seksyen, demo, troli dan butang WhatsApp berfungsi. Checkout menghantar pesanan terus ke WhatsApp dengan No. Rujukan (pesanan **tidak** direkod dalam pangkalan data, dan Admin Dashboard serta "Semak Pembelian" memerlukan Supabase + Vercel). Untuk menukar teks/harga dalam versi statik, ubah `shared/defaults.js` dan jalankan semula `npm run build:github`.

> Nota Windows: jika perintah gagal kerana pemboleh ubah persekitaran, jalankan melalui Git Bash.

---

## 8. Cara deploy ke Vercel

1. Muat naik projek ke GitHub (fail `.env` **tidak** dimuat naik; ia sudah ada dalam `.gitignore`).
2. Di https://vercel.com → **Add New Project** → import repositori. Framework **Vite** dikesan secara automatik (Build: `npm run build`, Output: `dist`).
3. **Settings → Environment Variables**: masukkan semua pemboleh ubah daripada `.env.example` (gunakan nilai production).
4. **Deploy**. Folder `/api` dijalankan sebagai fungsi serverless, dan `vercel.json` mengendalikan routing SPA serta header keselamatan.
5. **Domain:** Settings → Domains → tambah domain anda, kemudian kemas kini `SITE_URL` dan deploy semula.
6. Uji satu pembelian sebenar bernilai kecil sebelum mempromosikan laman.

---

## 9. Analytics

Tetapkan dalam Environment Variables (kosongkan untuk mematikan):
```
VITE_GA_ID=G-XXXXXXXXXX        # Google Analytics 4
VITE_FB_PIXEL_ID=1234567890    # Facebook Pixel (boleh ditambah kemudian)
```
Acara yang direkod: `page_view`, `view_item` (demo), `add_to_cart`, `begin_checkout`, `generate_lead` (pesanan dihantar), `contact` (klik WhatsApp), dan `purchase` (hanya selepas admin mengesahkan bayaran). Acara ini dipetakan kepada `AddToCart`, `InitiateCheckout` dan `Purchase` untuk Facebook Pixel.

> Jika menggunakan analytics/pixel, kemas kini Polisi Privasi untuk menyatakannya.

---

## 10. Keselamatan

- **Admin**: log masuk Supabase Auth + semakan jadual `admins`. Semua penulisan dilindungi Row Level Security. Tiada PIN dalam kod.
- **Kunci rahsia** (service role, Resend) hanya digunakan di `/api` dan tidak pernah dihantar ke pelayar. Pemboleh ubah dengan awalan `VITE_` **didedahkan** kepada pelayar, jadi jangan letak rahsia di situ.
- **Harga** dikira semula di server. **Status DIBAYAR** hanya boleh ditetapkan oleh admin yang log masuk (melalui `/api/admin/order-action`).
- **Pautan game** tidak boleh dibaca oleh orang awam, dan hanya didedahkan untuk pesanan PAID.
- **Semak Pembelian** memerlukan No. Rujukan (rawak) **dan** e-mel yang tepat, dengan mesej ralat yang sama untuk "tiada" dan "tidak padan".
- Medan perangkap bot pada checkout, header keselamatan dalam `vercel.json`, dan `robots.txt` menyekat `/admin`.
- Untuk trafik tinggi, pertimbangkan *rate limiting* (contohnya Vercel Firewall) pada `/api/checkout` dan `/api/order-status`.

---

## 11. Senarai semak sebelum pelancaran

Admin → **Ringkasan** memaparkan senarai semak ini secara automatik.

- [ ] Supabase disambungkan, admin dicipta, pendaftaran awam dimatikan.
- [ ] Pautan game penuh diisi untuk **semua** produk (termasuk Haiwan Manjaku).
- [ ] WhatsApp / e-mel sokongan / media sosial diisi (Admin → Hubungan & Halaman).
- [ ] Jawapan FAQ bertanda **PERLU DISEMAK** (cara penghantaran, pemasangan aplikasi, tempoh akses) dikemas kini dengan maklumat yang disahkan.
- [ ] Polisi Privasi, Terma & Syarat, Polisi Refund disemak dan perkataan **DRAF** dibuang.
- [ ] Gambar sebenar game dimuat naik (pilihan; ilustrasi lalai disediakan).
- [ ] Nombor WhatsApp bayaran disahkan betul, dan satu pesanan ujian dibuat dari checkout hingga "Tandakan Dibayar".
- [ ] E-mel Resend diuji.
- [ ] `SITE_URL` menggunakan domain sebenar. Tambah `public/og-image.png` (1200×630) dan nyahkomen tag `og:image` dalam `index.html`.
- [ ] Testimoni: tambah **hanya** testimoni sebenar dengan kebenaran pelanggan.

---

## 12. Struktur projek & mengembangkan marketplace

```
api/                       Fungsi serverless (Vercel)
  checkout.js              Rekod pesanan (PENDING) sebelum bayaran WhatsApp
  order-status.js          Status pesanan (halaman pesanan & Semak Pembelian)
  admin/order-action.js    Tandakan dibayar / batal / hantar semula akses (admin)
  _lib/                    Helper: supabase, e-mel, pesanan
shared/
  defaults.js              Data awal (produk, Combo, FAQ, halaman)
  pricing.js               Logik harga & validasi (dikongsi pelayar + server)
supabase/
  schema.sql               Jadual, RLS, storan
  seed.sql                 Data awal (dijana)
src/
  sections/                Seksyen sales page (Hero, Products, Combo, Demo, …)
  components/              Header, Footer, Troli, Modal, Demo, ilustrasi produk
  pages/                   Home, Checkout, Pesanan (bayar via WhatsApp), Semak, Halaman Polisi
  pages/admin/             Admin Dashboard (tab-tab)
  context/                 Store (data), Cart, Toast
  data/demoQuestions.js    Soalan demo Level 1
tests/                     Ujian logik harga & pengesahan bayaran manual
```

**Menambah produk digital baharu** (contohnya Sains atau modul guru): Admin → Produk → **Produk Baharu**. Kad produk, troli, checkout, bayaran WhatsApp dan penghantaran akses berfungsi secara automatik. Untuk demo terbina dalam, tambah soalan dalam `src/data/demoQuestions.js` menggunakan ID produk sebagai kunci. Untuk ilustrasi tersuai, tambah kes baharu dalam `src/components/ProductArt.jsx` atau muat naik gambar sahaja.

**Warna jenama** ditetapkan dalam `tailwind.config.js` (`brand.purple #5425B8`, `brand.blue #2878FF`, `brand.yellow #FFD447`, `brand.lavender #F4F0FF`).
