/* ============================================================
 * NUSANTARA WIFI — RELIABILITY WORKSPACE
 * Phase 06: connection & database integrity checks.
 * Read-only from the frontend; no repair/write operation is exposed.
 * ============================================================ */
(function(){
  'use strict';
  const SID='reliabilityWorkspaceStyle';
  const $id=id=>document.getElementById(id);
  const escSafe=v=>typeof esc==='function'?esc(String(v??'')):String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  function styles(){return;}
  function syncRoadmap(){
    const page=$id('page-roadmap');if(!page)return;
    const cards=page.querySelectorAll('.roadmap-card');
    if(cards.length>=6){
      cards[3].classList.remove('next');cards[3].classList.add('done');
      cards[4].classList.remove('next');cards[4].classList.add('done');
      cards[5].classList.remove('planned');cards[5].classList.add('next');
      const s4=cards[3].querySelector('.roadmap-status'),s5=cards[4].querySelector('.roadmap-status'),s6=cards[5].querySelector('.roadmap-status');
      if(s4)s4.textContent='SELESAI';if(s5)s5.textContent='SELESAI';if(s6)s6.textContent='BERIKUTNYA';
    }
    const value=page.querySelector('.roadmap-progress-value'),bar=page.querySelector('.roadmap-progress-bar span'),small=page.querySelector('.roadmap-progress small');
    if(value)value.textContent='83.3%';if(bar)bar.style.width='83.3%';if(small)small.textContent='5 dari 6 fase utama selesai.';
    const now=page.querySelector('.roadmap-now strong'),desc=page.querySelector('.roadmap-now span');
    if(now)now.textContent='Next focus · Reliability & Scale';
    if(desc)desc.textContent='Connection check dan database integrity monitor sudah tersedia. Fokus berikutnya adalah reliability lanjutan, resilience, dan kesiapan scale.';
  }
  function ensure(){
    const page=$id('page-dashboard');if(!page||$id('reliabilityWorkspace'))return;
    const anchor=$id('managementDecision')||$id('analyticsWorkspace')||$id('dashboardAnalytics')||page.querySelector('.stats-grid');if(!anchor)return;
    const x=document.createElement('section');x.id='reliabilityWorkspace';x.className='reliability-panel';x.innerHTML='<div class="reliability-head"><div><div class="reliability-title">System reliability</div><div class="reliability-sub">Pemeriksaan read-only untuk koneksi Web App dan integritas dasar database.</div></div><div class="reliability-actions"><button id="reliabilityCheck" class="reliability-btn" type="button">Periksa sistem</button></div></div><div id="reliabilityGrid" class="reliability-grid"><div class="reliability-item"><div class="reliability-label">Status</div><div class="reliability-value"><span class="reliability-state warn">Belum diperiksa</span></div><div class="reliability-note">Jalankan pemeriksaan untuk mendapatkan status terbaru.</div></div><div class="reliability-item"><div class="reliability-label">Data frontend</div><div class="reliability-value">Siap</div><div class="reliability-note">Data yang sedang digunakan halaman ini.</div></div><div class="reliability-item"><div class="reliability-label">Audit database</div><div class="reliability-value">Belum diperiksa</div><div class="reliability-note">Audit tidak mengubah data.</div></div></div><div id="reliabilityFoot" class="reliability-foot"><strong>Safety rule · </strong>pemeriksaan ini hanya membaca status. Tidak ada fungsi repair yang dipanggil dari Web App.</div>';
    anchor.insertAdjacentElement('afterend',x);$id('reliabilityCheck').addEventListener('click',runCheck)
  }
  function setBusy(b){const btn=$id('reliabilityCheck');if(!btn)return;btn.disabled=b;btn.textContent=b?'Memeriksa…':'Periksa sistem'}
  async function runCheck(){
    const wifi=window.Nusantara?.services?.wifi;
    if(!wifi?.testConnection||!wifi?.auditDatabase){
      const foot=$id('reliabilityFoot');if(foot)foot.innerHTML='<strong>Service layer belum siap · </strong>Pemeriksaan tidak dijalankan.';
      return;
    }
    setBusy(true);const grid=$id('reliabilityGrid'),foot=$id('reliabilityFoot');
    try{
      const [connectionResult,auditResult]=await Promise.all([wifi.testConnection(),wifi.auditDatabase()]);
      const connection=connectionResult?.data,audit=auditResult?.data||{};
      const safe=!!audit.safe,state=safe?'ok':'error',label=safe?'SEHAT':'PERLU PERBAIKAN';
      grid.innerHTML=`<div class="reliability-item"><div class="reliability-label">Status sistem</div><div class="reliability-value"><span class="reliability-state ${state}">${label}</span></div><div class="reliability-note">Koneksi backend berhasil diperiksa.</div></div><div class="reliability-item"><div class="reliability-label">Database</div><div class="reliability-value">${escSafe(safe?'Integrity OK':'Integrity issue')}</div><div class="reliability-note">${escSafe(audit.customerCount||0)} pelanggan · ${escSafe(audit.billCount||0)} tagihan · ${escSafe(audit.paymentCount||0)} pembayaran.</div></div><div class="reliability-item"><div class="reliability-label">Audit result</div><div class="reliability-value">${escSafe(audit.collisionCount||0)} collision · ${escSafe(audit.duplicateGroupCount||0)} duplicate</div><div class="reliability-note">${escSafe(connection||'Backend terhubung.')}</div></div>`;
      foot.innerHTML=`<strong>Last check · </strong>${escSafe(new Date().toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}))}. ${safe?'Tidak ditemukan collision pelanggan atau duplicate bill group oleh audit backend.':'Audit menemukan masalah; jangan lakukan perubahan massal sebelum ditinjau.'}`;
    }catch(err){
      grid.innerHTML='<div class="reliability-item"><div class="reliability-label">Status sistem</div><div class="reliability-value"><span class="reliability-state error">ERROR</span></div><div class="reliability-note">Pemeriksaan backend gagal dijalankan.</div></div><div class="reliability-item"><div class="reliability-label">Frontend</div><div class="reliability-value">Tetap aktif</div><div class="reliability-note">Kegagalan health check tidak menghapus data yang sudah dimuat.</div></div><div class="reliability-item"><div class="reliability-label">Pesan</div><div class="reliability-value">Tidak tersedia</div><div class="reliability-note">Periksa koneksi Web App atau lakukan refresh.</div></div>';
      foot.innerHTML=`<strong>Health check gagal · </strong>${escSafe(err?.message||'Request backend gagal.')}`;
    }finally{setBusy(false)}
  }
  function init(){styles();ensure();syncRoadmap();setTimeout(syncRoadmap,180)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  const old=window.renderAll;if(old)window.renderAll=function(){old();setTimeout(()=>{styles();ensure();syncRoadmap()},0)};
})();
