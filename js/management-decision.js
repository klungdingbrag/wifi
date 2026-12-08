/* ============================================================
 * NUSANTARA WIFI — MANAGEMENT DECISION DASHBOARD
 * Phase 05: turn billing analytics into actionable decisions.
 * ============================================================ */
(function(){
  'use strict';
  const SID='managementDecisionStyle';
  const $id=id=>document.getElementById(id);
  const n=v=>typeof num==='function'?num(v):Number(String(v||0).replace(/[^0-9-]/g,''))||0;
  const moneySafe=v=>typeof money==='function'?money(v):'Rp'+Number(v||0).toLocaleString('id-ID');
  const pkey=v=>typeof periodKey==='function'?periodKey(v):String(v||'').slice(0,7);
  const escSafe=v=>typeof esc==='function'?esc(String(v??'')):String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const activeCustomers=()=>APP.pelanggan.filter(c=>String(c.Status)==='Aktif');
  const ids=()=>new Set(activeCustomers().map(c=>String(c['ID Pelanggan'])));
  function prevPeriod(key){const [y,m]=String(key||'').split('-').map(Number);if(!y||!m)return key;const d=new Date(y,m-2,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`}
  function styles(){return;}
  function period(){return $id('billPeriod')?.value||(typeof periodNow==='function'?periodNow():'')}
  function ensure(){const a=$id('analyticsWorkspace');if(!a||$id('managementDecision'))return;const x=document.createElement('section');x.id='managementDecision';x.className='decision-panel';x.innerHTML='<div class="decision-head"><div><div class="decision-title">Management decision</div><div class="decision-sub">Signal operasional yang perlu diperhatikan pada periode terpilih.</div></div><span id="decisionOverall" class="decision-badge ok">STABIL</span></div><div id="decisionGrid" class="decision-grid"></div><div id="decisionNext" class="decision-next"></div>';a.insertAdjacentElement('afterend',x)}
  function render(){styles();ensure();const wrap=$id('managementDecision');if(!wrap)return;const p=period(),pr=prevPeriod(p),set=ids(),all=APP.tagihan||[],bills=all.filter(b=>set.has(String(b['ID Pelanggan']))&&pkey(b.Period||b.Periode)===p),prev=all.filter(b=>set.has(String(b['ID Pelanggan']))&&pkey(b.Period||b.Periode)===pr),unpaid=bills.filter(b=>String(b.Status)!=='Lunas'),prevUnpaid=prev.filter(b=>String(b.Status)!=='Lunas');const billed=bills.reduce((s,b)=>s+n(b.Nominal),0),out=unpaid.reduce((s,b)=>s+n(b.Nominal),0),col=billed-out,prevBilled=prev.reduce((s,b)=>s+n(b.Nominal),0),prevOut=prevUnpaid.reduce((s,b)=>s+n(b.Nominal),0),prevCol=prevBilled-prevOut,rate=billed?col/billed*100:0,prevRate=prevBilled?prevCol/prevBilled*100:0,today=new Date().toISOString().slice(0,10);const overdue=unpaid.filter(b=>{const d=String(b['Tanggal Jatuh Tempo']||b['Jatuh Tempo']||b.DueDate||'').slice(0,10);return d&&d<today});const overdueNom=overdue.reduce((s,b)=>s+n(b.Nominal),0),critical=overdue.filter(b=>{const d=String(b['Tanggal Jatuh Tempo']||b['Jatuh Tempo']||b.DueDate||'').slice(0,10);return d&&(new Date(today)-new Date(d))/86400000>30});const revenueDelta=prevCol?((col-prevCol)/prevCol*100):(col?100:0),outDelta=prevOut?((out-prevOut)/prevOut*100):(out?100:0),rateDelta=rate-prevRate;
    const items=[];let severity='ok';
    const add=(label,value,signal,action,level)=>{items.push({label,value,signal,action,level});if(level==='critical')severity='critical';else if(level==='warn'&&severity==='ok')severity='warn'};
    add('Collection rate',rate.toLocaleString('id-ID',{maximumFractionDigits:1})+'%',rateDelta>=0?'NAIK':'TURUN',rateDelta<0?`Turun ${Math.abs(rateDelta).toLocaleString('id-ID',{maximumFractionDigits:1})} poin vs ${pr}. Fokus penagihan.`:'Collection rate membaik atau stabil. Pertahankan ritme follow-up.',rate<70?'critical':rate<90?'warn':'ok');
    add('Pendapatan',moneySafe(col),revenueDelta>=0?'NAIK':'TURUN',revenueDelta<0?`Turun ${Math.abs(revenueDelta).toLocaleString('id-ID',{maximumFractionDigits:1})}% dari periode sebelumnya. Cek penyebab pembayaran tertunda.`:'Pendapatan periode ini tidak turun dari periode sebelumnya.',revenueDelta<-20?'critical':revenueDelta<0?'warn':'ok');
    add('Outstanding',moneySafe(out),outDelta>0?'NAIK':'TERKENDALI',outDelta>0?`Outstanding naik ${outDelta.toLocaleString('id-ID',{maximumFractionDigits:1})}%. Prioritaskan pelanggan dengan nominal terbesar.`:'Outstanding tidak meningkat dibanding periode sebelumnya.',outDelta>20?'critical':outDelta>0?'warn':'ok');
    add('Piutang overdue',moneySafe(overdueNom),overdue.length?`${overdue.length} TAGIHAN`:'AMAN',overdue.length?`${critical.length} tagihan >30 hari. Hubungi pelanggan prioritas lebih dulu.`:'Tidak ada tagihan yang melewati jatuh tempo.',critical.length?'critical':overdue.length?'warn':'ok');
    const labels={ok:'STABIL',warn:'PERLU PERHATIAN',critical:'PRIORITAS TINGGI'};const badge=$id('decisionOverall');badge.className=`decision-badge ${severity}`;badge.textContent=labels[severity];$id('decisionGrid').innerHTML=items.map(x=>`<div class="decision-item"><div class="decision-item-top"><span class="decision-item-label">${escSafe(x.label)}</span><span class="decision-item-signal ${x.level}">${escSafe(x.signal)}</span></div><div class="decision-item-value">${escSafe(x.value)}</div><div class="decision-item-action">${escSafe(x.action)}</div></div>`).join('');
    let next='Tidak ada anomali besar. Pertahankan collection dan lakukan monitoring rutin.';if(severity==='critical')next='Prioritas hari ini: selesaikan tagihan overdue/bernominal besar terlebih dahulu, lalu lakukan follow-up WhatsApp pada pelanggan terkait.';else if(severity==='warn')next='Prioritas: lakukan follow-up pada outstanding terbesar dan pantau collection rate sampai akhir periode.';$id('decisionNext').innerHTML=`<strong>Next action · </strong><span>${escSafe(next)}</span>`;
  }
  function init(){render();setTimeout(render,160)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  const old=window.renderAll;if(old)window.renderAll=function(){old();setTimeout(render,0)};
  const oldAnalytics=window.renderAnalyticsWorkspace;if(oldAnalytics)window.renderAnalyticsWorkspace=function(){oldAnalytics();setTimeout(render,0)};
})();