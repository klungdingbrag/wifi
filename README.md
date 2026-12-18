# Nusantara WiFi Group

Aplikasi operasional layanan WiFi untuk mengelola pelanggan, tagihan bulanan, pembayaran, dan histori. Branch `ui-uxv3` menjadi tempat pengembangan antarmuka dan alur WiFi. Absensi dan payroll berada di luar cakupan.

## Gambaran sistem

Frontend berupa aplikasi satu halaman (SPA) berbasis HTML, CSS, dan JavaScript tanpa proses build. GitHub Pages menyajikan file statis. Google Apps Script menyediakan API HTTP yang membaca dan menulis Google Sheets.

```mermaid
flowchart LR
  U[Operator] --> F[GitHub Pages · index.html]
  F --> J[JavaScript · navigasi dan modul]
  J --> S[Adapter layanan WiFi]
  S --> A[Google Apps Script Web App]
  J -. fallback baca .-> A
  A --> D[(Google Sheets)]
  J --> W[WhatsApp · wa.me]
```

Google Sheets menyimpan data utama. Objek `APP` di browser memuat salinan data untuk tampilan dan filter. Perubahan dikirim ke backend lalu data dimuat kembali. Tautan WhatsApp membuka pesan yang disiapkan di browser dan tidak mengirim pesan otomatis.

## Struktur repository

| Lokasi | Peran |
| --- | --- |
| `index.html` | Titik masuk, struktur halaman, navigasi, formulir, dan dialog. |
| `css/` | Tata letak, token warna dan tipografi, tema, komponen, serta penyesuaian responsif. |
| `js/` | Data aplikasi, interaksi, modul, dan adapter layanan. |
| `code.gs` | Router API dan operasi Google Sheets. |
| `setup.gs` | Pembuatan struktur awal dan validasi sheet. Menjalankan setup dapat mengosongkan data. |
| `diagnostics.html`, `diagnostics-payment.html`, `diagnostics-payment-v2.html` | Halaman pemeriksaan terpisah untuk koneksi dan pembayaran. |
| `docs/` | Catatan roadmap produk dan kontrak layanan frontend. |

### CSS

| File | Tanggung jawab |
| --- | --- |
| `style.css` | Dasar tata letak, komponen, token, dan fokus keyboard. |
| `refactor-ui.css` | Warna dan penyesuaian tema terang/gelap. |
| `ui-loading.css` | Tampilan pemuatan. |
| `dashboard-pro.css` | Tampilan khusus dashboard. |
| `module-pages.css` | Tata letak bersama halaman modul, tabel, filter, dan kartu. |
| `billing-period.css` | Navigasi periode tagihan. |
| `module-runtime.css` | Gaya komponen interaksi dan modul yang dikonsolidasikan, termasuk analitik, pembayaran, keandalan, serta Roadmap. |
| `business-shell.css` | Penyesuaian identitas dan shell yang dimuat oleh `business-shell.js`. |
| `payment-feedback.css` | Gaya umpan balik pembayaran yang tersedia di repository. |

Urutan stylesheet pada `index.html` memengaruhi aturan akhir. Periksa juga stylesheet yang dimuat melalui JavaScript sebelum menambah selector.

### JavaScript dan pemuatan

| File | Tanggung jawab |
| --- | --- |
| `app.js` | `APP`, API dasar, navigasi halaman, renderer, formulir, dan aksi pelanggan/tagihan. |
| `ui-loading.js` | Memuat ulang data, status sinkronisasi, validasi respons, timeout, dan fallback pembacaan API. |
| `cancel-payment.js` | Alur pembayaran dan pembatalan, status tombol, serta tampilan baris tagihan. |
| `customer-workspace.js` | Pengurutan dan penyempurnaan kartu pelanggan. |
| `dashboard-widgets.js` | Grafik pendapatan, ringkasan pelanggan dan histori pada dashboard. |
| `module-navigation.js` | Navigasi hash, menu mobile, overlay, dan pemasangan halaman Roadmap serta workspace pembayaran. |
| `module-summary.js` | Ringkasan KPI Tagihan, Pelanggan, Pembayaran, dan Histori. |
| `theme-system.js` | Pilihan tema yang disimpan di `localStorage` serta pemuatan modul tambahan. |
| `bill-period-nav.js` | Pilihan periode dan navigasi bulan sebelumnya, bulan ini, serta bulan berikutnya. |
| `payment-workspace.js` | Filter transaksi, daftar dan detail pembayaran. |
| `nusantara-services.js` | Adapter `Nusantara.services.wifi`, pembungkus hasil dan pencatatan status request. |
| `analytics-workspace.js`, `analytics-trend.js`, `analytics-deep-dive.js` | Ringkasan dan analisis dashboard berdasarkan periode. |
| `management-decision.js` | Prioritas operasional berdasarkan kondisi tagihan. |
| `reliability-workspace.js` | Pemeriksaan sistem pada dashboard. |
| `reliability-resilience.js` | Status refresh, penanganan kegagalan dan isolasi kesalahan render. |
| `reliability-hardening.js` | Menggabungkan permintaan refresh yang sedang berjalan. |
| `business-roadmap.js` | Konten halaman Roadmap WiFi. |
| `business-shell.js` | Identitas Nusantara WiFi Group dan konteks dashboard. |

`index.html` memuat skrip inti secara berurutan. `module-navigation.js` memuat workspace pembayaran dan dapat memuat ulang skrip tema melalui loader. `theme-system.js` memuat service dan modul analitik, keandalan, Roadmap, serta shell secara dinamis. `ui-loading.js` juga memastikan service tersedia sebelum pembacaan. Sejumlah modul membungkus renderer yang sudah ada melalui fungsi global. Perhatikan urutan inisialisasi dan event `DOMContentLoaded` ketika mengubah integrasi.

## Navigasi dan halaman

| Halaman | Alur utama |
| --- | --- |
| Dashboard | Menampilkan KPI pelanggan aktif, tagihan, belum bayar, dan lunas. Periode mengikuti pilihan tagihan. Grafik dan prioritas membantu memilih tindak lanjut. Aksi cepat membuka formulir pelanggan, pembuatan tagihan, atau pembayaran. |
| Tagihan | Pilih periode, cari pelanggan atau ID, dan saring status. Tagihan pelanggan aktif ditampilkan dengan jatuh tempo dan nominal. Aksi meliputi buat tagihan, bayar, batalkan pembayaran, dan buka WhatsApp. |
| Pembayaran | Cari dan saring transaksi menurut periode, metode, serta status. Pilih transaksi untuk melihat detail dan opsi pembatalan jika tersedia. |
| Pelanggan | Cari, saring, dan urutkan pelanggan. Tambah atau edit kontak, paket, tarif, tanggal pasang, status, alamat, dan catatan. Detail menampilkan histori terkait. |
| Histori | Menampilkan jejak aktivitas dari `Audit_Log`, diurutkan menurut waktu. Tampilan utama membatasi daftar hingga 100 entri terbaru. |
| Roadmap | Menampilkan prioritas pengembangan WiFi dan area kerja. Konten berasal dari `business-roadmap.js` dan dapat diselaraskan oleh modul keandalan. |

Navigasi menggunakan `data-page`, kelas `active`, dan hash seperti `#tagihan`. Tombol kembali/maju browser ditangani melalui `popstate`. Menu mobile menggunakan sidebar dan overlay. Tema disimpan dengan kunci `nusantara-theme`.

## Siklus data

1. Saat halaman dibuka, frontend menyiapkan event, periode awal, navigasi, dan status pemuatan.
2. `loadInitialData()` meminta `getInitialData` melalui service WiFi jika tersedia. Jika service gagal, pembacaan langsung melalui `apiGet` dicoba. Permintaan memiliki batas waktu.
3. Backend mengembalikan `pelanggan`, `tagihan`, `pembayaran`, `auditLog`, dan `pengaturan`. Frontend memvalidasi struktur sebelum mengganti data.
4. `renderAll()` memperbarui tampilan. Modul tambahan memperbarui ringkasan dan workspace. Filter berjalan pada data yang sudah dimuat.
5. Aksi tulis mengirim POST. Setelah berhasil, frontend menampilkan umpan balik dan memuat ulang data. Jika refresh gagal, data lama dapat tetap terlihat bersama status kesalahan.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Service WiFi
  participant A as Apps Script
  participant D as Sheets
  B->>S: getInitialData()
  S->>A: GET action=getInitialData
  A->>D: Baca sheet
  D-->>A: Data
  A-->>S: JSON
  S-->>B: Hasil
  B->>B: Validasi dan render
  B->>A: POST aksi operasional
  A->>D: Validasi dan tulis
  A-->>B: Hasil aksi
  B->>B: Refresh data
```

## Kontrak API

URL Web App disetel di `API_URL` pada `js/app.js`. GET memakai parameter `action`. POST mengirim JSON dalam body dengan tipe `text/plain;charset=utf-8`. Respons backend berbentuk `{success:true,data:...}` atau `{success:false,message:...}`. Fungsi API frontend mengembalikan `data` dan melempar error jika respons gagal atau bukan JSON.

| Metode | Action | Parameter utama / hasil |
| --- | --- | --- |
| GET | `getInitialData` | Semua koleksi operasional dan pengaturan. |
| GET | `testConnection` | Pesan koneksi backend. |
| GET | `auditDatabase` | Ringkasan pemeriksaan benturan identitas dan kelompok tagihan duplikat. |
| POST | `addCustomer` | `nama`, `noWhatsApp`, `paketSpeed`, `tarifBulanan`, `alamat`, `tanggalPasang`, `status`, `catatan`. |
| POST | `updateCustomer` | Data pelanggan dan `rowIndex` atau `customerId`. |
| POST | `updateCustomerStatus` | `rowIndex` atau `customerId`, serta `status`. |
| POST | `deleteCustomer` | `rowIndex` atau `customerId`. |
| POST | `generateMonthlyBills` | `requestedPeriod` dalam format `YYYY-MM`. |
| POST | `payBill` | `billId` atau `rowIndex`, `method`, `note`. |
| POST | `cancelPayment` | `billId`, `reason` opsional. |

`repairDatabase` ditolak dari Web App. Perawatan manual dilakukan melalui editor Apps Script setelah meninjau dampaknya.

Service menyediakan `Nusantara.services.wifi` dengan operasi baca, tulis, dan `get`/`post` umum. Hasil service dibungkus dengan informasi operasi dan waktu. Pemanggilan lama melalui `apiGet` dan `apiPost` masih digunakan pada sejumlah alur. Lihat [kontrak service](docs/UNIFIED-SERVICE-LAYER.md).

## Penyimpanan Google Sheets

Backend terhubung dengan spreadsheet aktif pada proyek Apps Script. Header dan urutan kolom perlu dijaga karena beberapa operasi tulis menggunakan posisi kolom.

| Sheet | Kolom utama |
| --- | --- |
| `Pelanggan` | ID Pelanggan, Nama Pelanggan, No WhatsApp, Paket Speed, Tarif Bulanan, Alamat, Tanggal Pasang, Status, Catatan |
| `Tagihan` | ID Tagihan, ID Pelanggan, Nama, Periode, Jatuh Tempo, Nominal, Status, Tgl Bayar, Metode |
| `Pembayaran` | ID Pembayaran, ID Tagihan, ID Pelanggan, Nama Pelanggan, Periode, Nominal, Tanggal Bayar, Metode, Petugas, Catatan, Status |
| `Audit_Log` | Timestamp, User, Action, Sheet, Reference, Description |
| `Pengaturan` | Parameter, Nilai |

`setup.gs` membuat kolom awal pembayaran hingga Catatan. Backend menambahkan kolom Status saat diperlukan. Pengaturan mencakup nama bisnis, informasi pembayaran, kontak, dan tanggal jatuh tempo melalui `JATUH_TEMPO`.

Relasi utama menggunakan ID Pelanggan dan ID Tagihan. ID pelanggan menggunakan awalan `WF-`, tagihan menggunakan `INV-`, dan pembayaran menggunakan `PAY-`. Backend menghasilkan ID dan mencatat perubahan pada `Audit_Log`.

## Alur operasional

### Pelanggan

1. Operator membuka formulir dan mengisi data pelanggan.
2. Backend menambahkan pelanggan dengan ID baru atau memperbarui baris yang dipilih.
3. Status layanan adalah Aktif atau Nonaktif. Penghapusan menghapus master pelanggan dan mempertahankan histori tagihan serta pembayaran.
4. Frontend memuat ulang data dan memperbarui kartu serta ringkasan.

### Tagihan bulanan

1. Operator memilih periode dan menjalankan Buat tagihan.
2. Backend mengambil pelanggan aktif dan memeriksa pasangan ID pelanggan dan periode yang sudah ada.
3. Tagihan baru dibuat untuk pasangan yang belum ada. Nominal berasal dari tarif pelanggan dan jatuh tempo dari pengaturan, dibatasi tanggal 1 sampai 28.
4. Tagihan dimulai dengan status Belum Bayar. Backend mencatat hasil pembuatan di audit.
5. Daftar operasional menampilkan tagihan untuk pelanggan yang masih aktif. Data historis tetap berada di sheet.

### Pembayaran dan pembatalan

1. Operator memilih Bayar pada tagihan, lalu menentukan metode dan catatan.
2. Backend memeriksa tagihan, status, pelanggan, dan pembayaran aktif yang sudah ada. Script lock membatasi transaksi bersamaan.
3. Pembayaran dicatat dengan status Valid dan tagihan berubah menjadi Lunas. Backend mencatat audit dan frontend memuat ulang data.
4. Untuk pembatalan, operator mengonfirmasi dan dapat memberi alasan. Backend menandai pembayaran Dibatalkan, mengembalikan tagihan ke Belum Bayar, dan mencatat audit.
5. Backend berupaya menghapus baris pembayaran baru bila penulisan tagihan gagal setelah pembayaran ditulis. Periksa audit jika rollback gagal.

### WhatsApp

Aksi WhatsApp menormalkan nomor Indonesia dan membuka `wa.me` dengan pesan berisi detail tagihan serta informasi pembayaran dari pengaturan yang tersedia. Operator meninjau dan mengirim pesan melalui WhatsApp.

## Keandalan dan batasan

- Status sinkronisasi dan tombol Refresh data membantu operator memperbarui data. Hardening menggabungkan refresh yang beririsan.
- Pembuatan tagihan memeriksa duplikasi per pelanggan dan periode. Pembayaran dan pembatalan menggunakan script lock.
- Pemeriksaan `auditDatabase` melaporkan benturan nama historis dan kelompok tagihan duplikat. Hasil perlu ditinjau sebelum perbaikan manual.
- API belum memiliki autentikasi aplikasi. Jika Web App dibuka untuk Anyone, pihak yang mengetahui URL dapat memanggil endpoint sesuai izin deployment. Tinjau kontrol akses sebelum penggunaan produksi.
- `_rowIndex` dibentuk saat membaca sheet. Baris kosong di tengah sheet dapat memengaruhi kecocokan indeks karena pembacaan menyaring baris kosong terlebih dahulu. Utamakan ID stabil pada perubahan berikutnya.
- Data transaksi dan informasi pelanggan termasuk data operasional. Batasi akses spreadsheet dan hindari menyalin data pelanggan ke repository.

## Menjalankan dan menerapkan

1. Siapkan spreadsheet dan proyek Google Apps Script yang terhubung dengannya.
2. Salin `code.gs` dan `setup.gs` ke proyek Apps Script. Untuk database baru, jalankan `setupDatabase()` sekali setelah meninjau data contoh dan struktur.
3. **Jangan menjalankan `setupDatabase()` pada database berisi data produksi.** Fungsi tersebut membersihkan dan membuat ulang isi sheet aplikasi. Buat cadangan sebelum perubahan struktur.
4. Deploy sebagai Web App dengan identitas dan izin akses yang sesuai. Salin URL berakhiran `/exec` ke `API_URL` di `js/app.js`.
5. Sajikan file frontend melalui GitHub Pages. Pastikan path relatif, konfigurasi endpoint, dan izin Web App sesuai dengan lingkungan.
6. Periksa koneksi melalui `testConnection` atau halaman diagnostics. Untuk perubahan yang menulis data, gunakan spreadsheet uji terlebih dahulu.

Frontend tidak memerlukan instalasi paket atau bundler. Untuk pengembangan lokal, sajikan root repository melalui server HTTP statis agar path relatif bekerja.

## Pengembangan branch

- `main` menyimpan jalur utama. `ui-uxv3` digunakan untuk pengembangan antarmuka WiFi.
- Tinjau perubahan terhadap branch tujuan sebelum integrasi. Pertahankan kontrak API dan urutan kolom ketika mengubah UI.
- Periksa tampilan desktop dan mobile, tema terang dan gelap, navigasi keyboard, serta status loading dan error.
- Untuk perubahan backend, periksa action, parameter, validasi, audit, dan perilaku saat request bersamaan menggunakan data uji.
- Roadmap produk tersedia di [docs/NUSANTARA-WIFI-ROADMAP.md](docs/NUSANTARA-WIFI-ROADMAP.md). Halaman Roadmap aplikasi juga memiliki konten di `js/business-roadmap.js`.

Referensi historis baseline `main` yang tercatat sebelumnya adalah `369fe2eac4be1b6538fa66145104593465810033`. Gunakan riwayat Git untuk mengetahui posisi branch terkini.
