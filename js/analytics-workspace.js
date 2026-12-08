/* ============================================================
 * NUSANTARA WIFI — ANALYTICS WORKSPACE
 * Phase 05: operational analytics & management signals.
 * ============================================================ */
(function(){
  'use strict';
  const SID='analyticsWorkspaceStyle';
  const $id=id=>document.getElementById(id);
  const n=v=>typeof num==='function'?num(v):Number(String(v||0).replace(/[^0-9-]/g,''))||0;
  const moneySafe=v=>typeof money==='function'?money(v):'Rp'+Number(v||0).toLocaleString('id-ID');
  const pkey=v=>typeof periodKey==='function'?periodKey(v):String(v||'').slice(0,7);
  const activeCustomers=()=>APP.pelanggan.filter(c=>String(c.Status)==='Aktif');
  const activeIds=()=>new Set(activeCustomers().map(c=>String(c['ID Pelanggan'])));
  function previousPeriod(key){
    const [y,m]=String(key||'').split('-').map(Number);
    if(!y||!m)return key;
    const d=new Date(y,m-2,1);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
  }
  function styles(){return;}
  function period(){return $id('billPeriod')?.value||periodNow()}
  function ensure(){
    const page=$id('page-dashboard');if(!page||$id('analyticsWorkspace'))return;
    const anchor=$id('dashboardAnalytics')||page.querySelector('.stats-grid');if(!anchor)return;
    const wrap=document.createElement('section');wrap.id='analyticsWorkspace';wrap.className='analytics-workspace';
    wrap.innerHTML='<div class="panel-kicker">MANAGEMENT ANALYTICS</div><div class="analytics-grid" id="analyticsKpis"></div><div class="analytics-panels"><section class="analytics-panel"><div class="analytics-panel-head"><div><div class="analytics-panel-title">Revenue & collection</div><div class="analytics-panel-sub">Perbandingan periode terpilih dengan bulan sebelumnya.</div></div></div><div id="analyticsRevenue" class="analytics-list"></div></section><section class="analytics-panel"><div class="analytics-panel-head"><div><div class="analytics-panel-title">Outstanding aging</div><div class="analytics-panel-sub">Tagihan aktif berdasarkan umur keterlambatan.</div></div></div><div id="analyticsAging" class="analytics-bars"></div></section></div><div class="analytics-panels"><section class="analytics-panel"><div class="analytics-panel-head"><div><div class="analytics-panel-title">Customer signal</div><div class="analytics-panel-sub">Sinyal pertumbuhan dan kualitas data pelanggan.</div></div></div><div id="analyticsCustomerSignal" class="analytics-list"></div></section><section class="analytics-panel"><div class="analytics-panel-head"><div><div class="analytics-panel-title">Follow-up priority</div><div class="analytics-panel-sub">Pelanggan aktif yang memiliki tagihan belum lunas.</div></div></div><div id="analyticsFollowup" class="analytics-followup"></div></section></div>';
    anchor.insertAdjacentElement('afterend',wrap)
  }
  function syncRoadmap(){
    const page=$id('page-roadmap');if(!page)return;
    const cards=page.querySelectorAll('.roadmap-card');if(cards.length>=6){cards[3].classList.remove('next');cards[3].classList.add('done');cards[3].querySelector('.roadmap-status').textContent='SELESAI';cards[4].classList.remove('planned');cards[4].classList.add('next');cards[4].querySelector('.roadmap-status').textContent='BERIKUTNYA'}
    const value=page.querySelector('.roadmap-progress-value'),bar=page.querySelector('.roadmap-progress-bar span'),small=page.querySelector('.roadmap-progress small');if(value)value.textContent='66.7%';if(bar)bar.style.width='66.7%';if(small)small.textContent='4 dari 6 fase utama selesai.';
    const now=page.querySelector('.roadmap-now strong'),desc=page.querySelector('.roadmap-now span');if(now)now.textContent='Next focus · Analytics & Management';if(desc)desc.textContent='Transaction Center sudah menjadi pusat transaksi. Fokus berikutnya adalah mengubah data billing menjadi insight operasional untuk membantu keputusan harian.';
  }
  function render(){
    styles();ensure();syncRoadmap();const wrap=$id('analyticsWorkspace');if(!wrap)return;
    const p=period(),prev=previousPeriod(p),ids=activeIds(),customers=activeCustomers();
    const allBills=APP.tagihan||[];
    const bills=allBills.filter(b=>ids.has(String(b['ID Pelanggan']))&&pkey(b.Period||b.Periode)===p);
    const prevBills=allBills.filter(b=>ids.has(String(b['ID Pelanggan']))&&pkey(b.Period||b.Periode)===prev);
    const unpaid=bills.filter(b=>String(b.Status)!=='Lunas');
    const validPayments=(APP.pembayaran||[]).filter(x=>pkey(x.Period||x.Periode)===p&&!/dibatalkan/i.test(String(x.Status||'')));
    const billed=bills.reduce((s,b)=>s+n(b.Nominal),0),outstanding=unpaid.reduce((s,b)=>s+n(b.Nominal),0),collected=billed-outstanding;
    const prevBilled=prevBills.reduce((s,b)=>s+n(b.Nominal),0),prevOutstanding=prevBills.filter(b=>String(b.Status)!=='Lunas').reduce((s,b)=>s+n(b.Nominal),0),prevCollected=prevBilled-prevOutstanding;
    const rate=billed?collected/billed*100:0,prevRate=prevBilled?prevCollected/prevBilled*100:0,today=new Date().toISOString().slice(0,10);
    const overdue=unpaid.filter(b=>{const d=String(b['Tanggal Jatuh Tempo']||b['Jatuh Tempo']||b.DueDate||'').slice(0,10);return d&&d<today});
    const kpis=[['Collection rate',rate.toLocaleString('id-ID',{maximumFractionDigits:1})+'%','Nominal '+p],['Outstanding',moneySafe(outstanding),unpaid.length+' tagihan belum bayar'],['Overdue',overdue.length,moneySafe(overdue.reduce((s,b)=>s+n(b.Nominal),0))],['Transaksi valid',validPayments.length,moneySafe(validPayments.reduce((s,x)=>s+n(x.Nominal),0))]];
    $id('analyticsKpis').innerHTML=kpis.map((x,i)=>`<div class="analytics-card ${i===1||i===2?'warning':i===0?'success':''}"><div class="analytics-card-kicker">${esc(x[0])}</div><div class="analytics-card-value">${esc(x[1])}</div><div class="analytics-card-note">${esc(x[2])}</div></div>`).join('');
    function delta(cur,old,reverse=false){const d=cur-old,abs=old?Math.abs(d/old*100):cur?100:0;const cls=d===0?'flat':((d>0)!==reverse?'up':'down');const sign=d>0?'+':d<0?'−':'±';return `<span class="analytics-delta ${cls}">${sign}${abs.toLocaleString('id-ID',{maximumFractionDigits:1})}%</span>`}
    const revenueRows=[['Pendapatan terkumpul',moneySafe(collected),delta(collected,prevCollected)],['Collection rate',rate.toLocaleString('id-ID',{maximumFractionDigits:1})+'%',delta(rate,prevRate)],['Outstanding',moneySafe(outstanding),delta(outstanding,prevOutstanding,true)],['Nilai tagihan',moneySafe(billed),delta(billed,prevBilled)]];
    $id('analyticsRevenue').innerHTML=revenueRows.map(x=>`<div class="analytics-list-item"><span>${esc(x[0])}</span><strong>${esc(x[1])}${x[2]}</strong></div>`).join('');
    const buckets=[['0–7 hari',0],['8–30 hari',0],['31+ hari',0]];
    unpaid.forEach(b=>{const d=String(b['Tanggal Jatuh Tempo']||b['Jatuh Tempo']||b.DueDate||'').slice(0,10);let age=0;if(d)age=Math.max(0,Math.floor((new Date(today)-new Date(d))/86400000));const idx=age<=7?0:age<=30?1:2;buckets[idx][1]+=n(b.Nominal)});
    const max=Math.max(...buckets.map(x=>x[1]),1);
    $id('analyticsAging').innerHTML=buckets.map(x=>`<div class="analytics-bar-row"><span>${x[0]}</span><div class="analytics-bar-track"><div class="analytics-bar-fill" style="width:${Math.round(x[1]/max*100)}%"></div></div><strong>${moneySafe(x[1])}</strong></div>`).join('');
    const totalCustomers=APP.pelanggan.length,filled=customers.filter(c=>String(c['Paket Speed']||'').trim()).length,recent=customers.filter(c=>String(c['Tanggal Pasang']||'').slice(0,7)===p).length,avgTariff=customers.length?customers.reduce((s,c)=>s+n(c['Tarif Bulanan']),0)/customers.length:0;
    const signals=[['Pelanggan aktif',customers.length],['Data paket terisi',`${filled}/${customers.length||0}`],['Pelanggan baru periode',recent],['Rata-rata tarif',moneySafe(avgTariff)],['Total customer records',totalCustomers]];
    $id('analyticsCustomerSignal').innerHTML=signals.map(x=>`<div class="analytics-list-item"><span>${esc(String(x[0]))}</span><strong>${esc(String(x[1]))}</strong></div>`).join('');
    const customerById=new Map(customers.map(c=>[String(c['ID Pelanggan']),c]));
    const followups=unpaid.map(b=>{const c=customerById.get(String(b['ID Pelanggan']))||{};const due=String(b['Tanggal Jatuh Tempo']||b['Jatuh Tempo']||b.DueDate||'').slice(0,10);const age=due?Math.max(0,Math.floor((new Date(today)-new Date(due))/86400000)):0;const priority=age>30?'critical':age>7?'follow':'monitor';return {b,c,due,age,priority}}).sort((a,b)=>n(b.b.Nominal)-n(a.b.Nominal));
    const top=followups.slice(0,6);
    if(!top.length){$id('analyticsFollowup').innerHTML='<div class="analytics-empty">Tidak ada tagihan yang perlu ditindaklanjuti pada periode ini.</div>'}
    else $id('analyticsFollowup').innerHTML=top.map(x=>{const phone=String(x.c['No. WhatsApp']||x.c.WhatsApp||'').replace(/\D/g,'');const wa=phone?`https://wa.me/${phone}`:'';const name=String(x.c.Nama||x.c['Nama Pelanggan']||x.b['Nama Pelanggan']||x.b['ID Pelanggan']||'Pelanggan');const label=x.priority==='critical'?'CRITICAL':x.priority==='follow'?'FOLLOW-UP':'MONITOR';const ageText=x.age>0?`${x.age} hari lewat jatuh tempo`:x.due?'Belum lewat jatuh tempo':'Jatuh tempo belum tersedia';return `<div class="analytics-followup-item"><div class="analytics-followup-main"><div class="analytics-followup-name">${esc(name)}</div><div class="analytics-followup-meta">${esc(String(x.b.Period||x.b.Periode||p))} · ${esc(ageText)}</div></div><div class="analytics-followup-right"><div class="analytics-followup-amount">${moneySafe(x.b.Nominal)}</div><span class="analytics-priority ${x.priority}">${label}</span>${wa?`<br><a class="analytics-wa" href="${wa}" target="_blank" rel="noopener">WhatsApp ↗</a>`:''}</div></div>`}).join('');
  }
  function init(){render();setTimeout(render,120)}
  window.renderAnalyticsWorkspace=render;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  const old=window.renderAll;if(old)window.renderAll=function(){old();setTimeout(render,0)};
})();
