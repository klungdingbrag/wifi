/* ============================================================
 * NUSANTARA WIFI — MODULE NAVIGATION
 * SPA navigation + mobile sidebar behavior + roadmap workspace.
 * ============================================================ */
(function(){
  'use strict';

  const validPages = new Set(['dashboard','tagihan','pelanggan','pembayaran','histori','roadmap']);

  function loadThemeSystem(){
    if(document.getElementById('themeSystemLoader'))return;
    const s=document.createElement('script');s.id='themeSystemLoader';s.src='js/theme-system.js';s.async=false;document.head.appendChild(s);
  }

  function loadPaymentWorkspace(){
    if(document.getElementById('paymentWorkspaceLoader'))return;
    const s=document.createElement('script');s.id='paymentWorkspaceLoader';s.src='js/payment-workspace.js';s.async=false;document.body.appendChild(s);
  }

  function installMobileSidebarStyle(){return;}

  function installRoadmapPage(){
    if(document.getElementById('page-roadmap'))return;
    const main=document.querySelector('.main');if(!main)return;
    const section=document.createElement('section');section.id='page-roadmap';section.className='page';
    section.innerHTML='<div class="panel roadmap-loading"><div class="panel-kicker">NUSANTARA WIFI GROUP · ROADMAP</div><h2>Menyiapkan roadmap WiFi…</h2></div>';
    main.appendChild(section);
  }

  function installRoadmapNav(){
    const nav=document.querySelector('.nav');if(!nav||nav.querySelector('[data-page="roadmap"]'))return;
    const system=Array.from(nav.querySelectorAll('.nav-group')).find(g=>g.querySelector('[data-page="histori"]'));
    if(system){const button=document.createElement('button');button.className='nav-item';button.dataset.page='roadmap';button.innerHTML='<span>◇</span><b>Roadmap</b>';system.appendChild(button);return;}
    const group=document.createElement('div');group.className='nav-group';group.innerHTML='<div class="nav-group-label">SISTEM</div><button class="nav-item" data-page="roadmap"><span>◇</span><b>Roadmap</b></button>';nav.appendChild(group);
  }

  function scrollPageTop(){window.scrollTo({top:0,left:0,behavior:'auto'});document.querySelector('.main')?.scrollTo({top:0,left:0,behavior:'auto'});}
  function setSidebarOverlay(show){const overlay=document.getElementById('sidebarOverlay');if(overlay)overlay.classList.toggle('show',show);}
  function closeMobileSidebar(){document.getElementById('sidebar')?.classList.remove('open');const menu=document.getElementById('mobileMenu');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Buka menu navigasi');setSidebarOverlay(false);}
  function syncSidebarOverlay(){const sidebar=document.getElementById('sidebar');setSidebarOverlay(!!sidebar?.classList.contains('open'));}
  function navigateTo(page,push=true){if(!validPages.has(page))page='dashboard';if(typeof window.showPage==='function')window.showPage(page);document.body.dataset.currentPage=page;closeMobileSidebar();scrollPageTop();if(push&&window.history&&window.history.replaceState){const hash='#'+page;if(window.location.hash!==hash)window.history.pushState({page},'',hash);}}
  function bindNavigation(){document.querySelectorAll('.nav-item[data-page], [data-page-link]').forEach(function(item){if(item.dataset.navBound==='1')return;item.dataset.navBound='1';item.addEventListener('click',function(){const page=item.dataset.page||item.dataset.pageLink;if(validPages.has(page))navigateTo(page,true);});});}

  window.addEventListener('DOMContentLoaded',function(){
    
    loadThemeSystem();installMobileSidebarStyle();installRoadmapPage();installRoadmapNav();loadPaymentWorkspace();bindNavigation();
    const sidebar=document.getElementById('sidebar'),menu=document.getElementById('mobileMenu');
    if(sidebar&&!document.getElementById('sidebarOverlay')){const overlay=document.createElement('div');overlay.id='sidebarOverlay';overlay.className='sidebar-overlay';overlay.setAttribute('aria-hidden','true');document.body.appendChild(overlay);overlay.addEventListener('click',closeMobileSidebar);}
    menu?.addEventListener('click',function(){requestAnimationFrame(function(){const isOpen=!!sidebar?.classList.contains('open');menu.setAttribute('aria-expanded',String(isOpen));menu.setAttribute('aria-label',isOpen?'Tutup menu navigasi':'Buka menu navigasi');syncSidebarOverlay();if(isOpen)scrollPageTop();});});sidebar?.addEventListener('transitionend',syncSidebarOverlay);
    const hash=window.location.hash.replace(/^#/,'');if(validPages.has(hash))navigateTo(hash,false);else scrollPageTop();document.addEventListener('keydown',function(event){if(event.key==='Escape')closeMobileSidebar();});
  });
  window.addEventListener('popstate',function(){const hash=window.location.hash.replace(/^#/,'');navigateTo(validPages.has(hash)?hash:'dashboard',false);});
})();
