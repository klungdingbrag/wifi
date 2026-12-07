# Nusantara WiFi Group — Roadmap WiFi

## Tujuan

Membuat satu aplikasi yang memudahkan operasional layanan WiFi: memantau tagihan, menerima pembayaran, mengelola pelanggan, dan menelusuri histori.

## Cakupan produk

Halaman utama aplikasi:

- **Dashboard** — ringkasan kondisi tagihan dan pembayaran.
- **Tagihan** — pembuatan, peninjauan, dan tindak lanjut tagihan bulanan.
- **Pembayaran** — pencatatan pembayaran pelanggan.
- **Pelanggan** — data kontak, paket, dan status layanan.
- **Histori** — jejak pembayaran dan aktivitas operasional.

Absensi dan payroll berada di luar cakupan aplikasi Nusantara WiFi Group.

## Area pengembangan

### 1. Alur tagihan — fokus saat ini

- Navigasi periode yang konsisten.
- Status dan nominal tagihan mudah dipindai.
- Pembuatan tagihan mencegah duplikasi.
- Pengingat pelanggan mudah dijalankan.

### 2. Pembayaran dan histori

- Konfirmasi dan feedback pembayaran jelas.
- Riwayat pembayaran mudah ditelusuri.
- Koreksi transaksi memiliki jejak audit.
- Filter histori mendukung pencarian cepat.

### 3. Data pelanggan

- Pencarian dan filter ringkas.
- Detail kontak, paket, dan status layanan mudah dibaca.
- Aksi WhatsApp dekat dengan informasi pelanggan.
- Hubungan antara pelanggan, tagihan, dan pembayaran konsisten.

### 4. Dashboard operasional

- Tagihan belum lunas dan pemasukan mudah dipahami.
- Tren pembayaran per periode.
- Pelanggan yang perlu ditindaklanjuti terlihat jelas.
- Ringkasan nyaman dibaca di layar kecil.

### 5. Keandalan

- Aksi tulis mengikuti kontrak backend.
- Pesan error dan status koneksi dapat ditindaklanjuti.
- Cegah aksi ganda saat request masih berjalan.
- Siapkan backup dan prosedur pemulihan data.

### 6. Konsistensi pengalaman

- Navigasi dan pola interaksi sama di lima halaman utama.
- Light mode dan dark mode tetap terbaca.
- Formulir dan dialog nyaman digunakan.
- Keyboard dan label aksesibel.

## Prinsip pengembangan

1. **Fokus WiFi** — setiap perubahan mendukung pelanggan, tagihan, pembayaran, histori, atau dashboard WiFi.
2. **Jaga data** — perubahan antarmuka mengikuti kontrak Google Apps Script dan struktur Google Sheets.
3. **Perbaiki bertahap** — lakukan perubahan terukur dan periksa dampaknya sebelum berpindah ke alur lain.
4. **Pertahankan jejak transaksi** — histori pembayaran tidak boleh hilang akibat perubahan data pelanggan.
