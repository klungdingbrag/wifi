# Nusantara WiFi Group — Service Layer

## Tujuan

Service layer menyediakan batas frontend untuk memanggil API WiFi dan mencatat hasil request tanpa mengubah endpoint, payload, atau kontrak backend.

## Kontrak

```text
window.Nusantara.services.wifi.*
```

Setiap operasi service memvalidasi request, meneruskan panggilan ke API Apps Script, membungkus hasil, dan menambahkan konteks operasi pada error.

## Operasi yang tersedia

Operasi baca:

```text
Nusantara.services.wifi.getInitialData()
Nusantara.services.wifi.testConnection()
Nusantara.services.wifi.auditDatabase()
Nusantara.services.wifi.get(action, params)
```

Operasi tulis:

```text
Nusantara.services.wifi.createCustomer(payload)
Nusantara.services.wifi.updateCustomer(payload)
Nusantara.services.wifi.deleteCustomer(payload)
Nusantara.services.wifi.generateBills(payload)
Nusantara.services.wifi.payBill(payload)
Nusantara.services.wifi.cancelPayment(payload)
Nusantara.services.wifi.post(action, payload)
```

Operasi tulis meneruskan action dan payload ke fungsi API yang digunakan aplikasi. Sebelum mengubah payload atau endpoint, periksa kontrak pada backend Apps Script.

## Response

Operasi sukses dibungkus dengan informasi module, operasi, waktu request, dan data backend. Error ditolak sebagai `Error` dengan properti `service` dan `operation`.

Service layer adalah adapter, bukan database kedua atau backend pengganti. Google Sheets tetap menjadi penyimpanan data dan Apps Script tetap menjadi API.
