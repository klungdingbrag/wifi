/* ============================================================
 * NUSANTARA WIFI GROUP — APP SHELL
 * WiFi billing and customer operations.
 * ============================================================ */
(function(){
'use strict';
const KEY='__nusantaraWifiGroupShell';
if(window[KEY]?.installed)return;
const state={installed:false,version:'2.0.0'};
function loadCss(){if(document.getElementById('businessShellStyle'))return;const link=document.createElement('link');link.id='businessShellStyle';link.rel='stylesheet';link.href='css/business-shell.css';document.head.appendChild(link)}
function installBrand(){
 const brand=document.querySelector('.sidebar .brand');
 if(brand){
  const title=brand.querySelector('.brand-title'),subtitle=brand.querySelector('.brand-subtitle'),mark=brand.querySelector('.brand-mark');
  if(title)title.textContent='Nusantara WiFi Group';
  if(subtitle)subtitle.textContent='WiFi Billing & Operations';
  if(mark)mark.textContent='NWG';
 }
 const title=document.querySelector('#loadingScreen .loading-title'),loadingMark=document.querySelector('#loadingScreen .brand-mark');
 if(title)title.textContent='Nusantara WiFi Group';
 if(loadingMark)loadingMark.textContent='NWG';
 document.title='Nusantara WiFi Group';
}
function installTopbarContext(){
 const left=document.querySelector('.topbar-left');
 if(!left||document.getElementById('wifiGroupContext'))return;
 const context=document.createElement('div');context.id='wifiGroupContext';context.className='business-shell-context';
 context.innerHTML='<span class="shell-context-dot"></span><strong>WiFi Group</strong><span>Tagihan · Pelanggan</span>';
 const actions=document.querySelector('.top-actions');if(actions)left.parentElement.insertBefore(context,actions);
}
function installNav(){
 const groups=Array.from(document.querySelectorAll('.nav .nav-group'));
 const operational=groups.find(g=>g.querySelector('[data-page="tagihan"]'));
 const customers=groups.find(g=>g.querySelector('[data-page="pelanggan"]'));
 const system=groups.find(g=>g.querySelector('[data-page="histori"]'));
 if(operational?.querySelector('.nav-group-label'))operational.querySelector('.nav-group-label').textContent='WI-FI';
 if(customers?.querySelector('.nav-group-label'))customers.querySelector('.nav-group-label').textContent='PELANGGAN';
 if(system?.querySelector('.nav-group-label'))system.querySelector('.nav-group-label').textContent='SISTEM';
 document.querySelectorAll('.nav [data-page="attendance"],.nav [data-page="payroll"],.nav [data-business-module="people"]').forEach(node=>node.remove());
}
function installDashboardContext(){
 const dashboard=document.getElementById('page-dashboard');if(!dashboard)return;
 const hero=dashboard.querySelector('.hero');if(!hero)return;
 const kicker=hero.querySelector('.hero-kicker'),heading=hero.querySelector('h2'),copy=hero.querySelector('p');
 if(kicker)kicker.textContent='NUSANTARA WIFI GROUP';
 if(heading)heading.innerHTML='Kelola layanan WiFi<br><span>dengan lebih tenang.</span>';
 if(copy)copy.textContent='Pantau tagihan, catat pembayaran, dan kelola pelanggan dari satu tempat.';
}
function install(){if(state.installed)return;loadCss();installBrand();installTopbarContext();installNav();installDashboardContext();state.installed=true;window[KEY]={installed:true,version:state.version}}
window[KEY]={installed:false,version:state.version,install};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();