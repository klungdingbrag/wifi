/* ============================================================
 * NUSANTARA WIFI GROUP — WI-FI ROADMAP
 * Roadmap produk untuk billing dan operasional WiFi.
 * Presentation only; does not alter business data or backend state.
 * ============================================================ */
(function(){
  'use strict';
  const STYLE_ID='nusantaraBusinessRoadmapStyle';
  const PAGE_ID='page-roadmap';
  function $(id){return document.getElementById(id)}
  function installStyles(){return;}
  function render(){
    const page=$(PAGE_ID);if(!page)return false;installStyles();page.dataset.roadmapType='wifi';
    page.innerHTML=`<div class="business-roadmap">
      <div class="business-roadmap-hero">
        <div class="business-roadmap-intro"><div class="panel-kicker">NUSANTARA WIFI GROUP · ROADMAP</div><h2>Fokus pengembangan WiFi</h2><p>Satu aplikasi untuk mengelola dashboard, tagihan, pembayaran, pelanggan, dan histori. Pengembangan diarahkan untuk membuat alur operasional WiFi lebih jelas, cepat, dan andal.</p></div>
        <div class="business-roadmap-progress"><div class="business-roadmap-progress-label">PRIORITAS SAAT INI</div><div class="business-roadmap-progress-value">WiFi</div><div class="business-roadmap-progress-bar"><span style="width:100%"></span></div><small>Seluruh iterasi produk berfokus pada layanan WiFi.</small></div>
      </div>
      <div class="business-roadmap-now"><strong>Fokus berikutnya · Penyempurnaan UI/UX WiFi</strong><span>Rapikan alur tagihan dan pembayaran, sederhanakan akses ke data pelanggan dan histori, lalu pastikan setiap aksi memberi status yang mudah dipahami.</span></div>
      <div class="business-roadmap-section-head"><h3>Area pengembangan</h3><p>Urutan kerja dapat disesuaikan berdasarkan kebutuhan operasional WiFi.</p></div>
      <div class="business-roadmap-grid">
        <article class="business-roadmap-card next"><div class="business-roadmap-card-head"><div><div class="business-roadmap-phase">01 · TAGIHAN</div><h4>Alur penagihan yang jelas</h4><p>Permudah pembuatan, peninjauan, dan tindak lanjut tagihan bulanan.</p></div><span class="business-roadmap-status">FOKUS</span></div><ul class="business-roadmap-list"><li>Navigasi periode yang konsisten</li><li>Status dan nominal tagihan mudah dipindai</li><li>Pembuatan tagihan mencegah duplikasi</li><li>Pengingat pelanggan mudah dijalankan</li></ul></article>
        <article class="business-roadmap-card planned"><div class="business-roadmap-card-head"><div><div class="business-roadmap-phase">02 · PEMBAYARAN</div><h4>Pencatatan dan histori pembayaran</h4><p>Buat transaksi mudah dicatat dan ditelusuri kembali.</p></div><span class="business-roadmap-status">BERIKUTNYA</span></div><ul class="business-roadmap-list"><li>Konfirmasi dan feedback pembayaran jelas</li><li>Riwayat pembayaran terkait dengan tagihan</li><li>Koreksi transaksi memiliki jejak audit</li><li>Filter histori mendukung pencarian cepat</li></ul></article>
        <article class="business-roadmap-card planned"><div class="business-roadmap-card-head"><div><div class="business-roadmap-phase">03 · PELANGGAN</div><h4>Data pelanggan praktis</h4><p>Temukan informasi pelanggan dan status layanannya dengan cepat.</p></div><span class="business-roadmap-status">RENCANA</span></div><ul class="business-roadmap-list"><li>Pencarian dan filter yang ringkas</li><li>Detail kontak dan paket mudah dibaca</li><li>Aksi WhatsApp dekat dengan informasi pelanggan</li><li>Hubungan pelanggan, tagihan, dan pembayaran konsisten</li></ul></article>
        <article class="business-roadmap-card planned"><div class="business-roadmap-card-head"><div><div class="business-roadmap-phase">04 · DASHBOARD</div><h4>Ringkasan operasional WiFi</h4><p>Berikan gambaran singkat untuk membantu menentukan tindakan harian.</p></div><span class="business-roadmap-status">RENCANA</span></div><ul class="business-roadmap-list"><li>Tagihan belum lunas dan pemasukan mudah dipahami</li><li>Tren pembayaran per periode</li><li>Pelanggan yang perlu ditindaklanjuti terlihat jelas</li><li>Ringkasan tetap nyaman dibaca di layar kecil</li></ul></article>
        <article class="business-roadmap-card planned"><div class="business-roadmap-card-head"><div><div class="business-roadmap-phase">05 · KEANDALAN</div><h4>Operasional aman dan stabil</h4><p>Jaga konsistensi data dan berikan jalur pemulihan saat terjadi masalah.</p></div><span class="business-roadmap-status">RENCANA</span></div><ul class="business-roadmap-list"><li>Validasi aksi tulis terhadap kontrak backend</li><li>Pesan error dan status koneksi yang dapat ditindaklanjuti</li><li>Pencegahan pengiriman aksi ganda</li><li>Backup dan prosedur pemulihan data</li></ul></article>
        <article class="business-roadmap-card planned"><div class="business-roadmap-card-head"><div><div class="business-roadmap-phase">06 · PENGALAMAN</div><h4>Konsistensi antarmuka</h4><p>Samakan pola tampilan dan interaksi di semua halaman WiFi.</p></div><span class="business-roadmap-status">BERKELANJUTAN</span></div><ul class="business-roadmap-list"><li>Navigasi konsisten untuk lima halaman utama</li><li>Light mode dan dark mode terbaca baik</li><li>Formulir dan dialog nyaman digunakan</li><li>Aksesibilitas keyboard dan label yang jelas</li></ul></article>
      </div>
      <div class="business-roadmap-principles">
        <div class="business-roadmap-principle"><strong>Fokus WiFi</strong><span>Dashboard, Tagihan, Pembayaran, Pelanggan, dan Histori adalah area produk.</span></div>
        <div class="business-roadmap-principle"><strong>Jaga data</strong><span>Perubahan antarmuka tetap mengikuti kontrak Apps Script dan Google Sheets.</span></div>
        <div class="business-roadmap-principle"><strong>Perbaiki bertahap</strong><span>Ubah satu alur, periksa dampaknya, lalu lanjutkan ke area berikutnya.</span></div>
      </div>
    </div>`;return true
  }
  function init(){if(render())return;let attempts=0;const timer=setInterval(function(){attempts++;if(render()||attempts>=40)clearInterval(timer)},100)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();