
// i18n
window.i18n={de:{brand:"SkyInter-Log",nav_home:"Home",nav_services:"Leistungen",nav_cases:"Case Studies",nav_digi:"Digitalisierung",nav_me:"Wer bin ich",nav_cv:"Lebenslauf",nav_gallery:"Galerie",nav_contact:"Kontakt",nav_pricing:"Preise",nav_blog:"Blog",nav_faq:"FAQ",nav_company:"Unternehmen"},
en:{brand:"SkyInter-Log",nav_home:"Home",nav_services:"Services",nav_cases:"Case Studies",nav_digi:"Digitalization",nav_me:"About",nav_cv:"CV",nav_gallery:"Gallery",nav_contact:"Contact",nav_pricing:"Pricing",nav_blog:"Blog",nav_faq:"FAQ",nav_company:"Company"},
nl:{brand:"SkyInter-Log",nav_home:"Home",nav_services:"Diensten",nav_cases:"Cases",nav_digi:"Digitalisering",nav_me:"Over mij",nav_cv:"CV",nav_gallery:"Galerij",nav_contact:"Contact",nav_pricing:"Prijzen",nav_blog:"Blog",nav_faq:"FAQ",nav_company:"Bedrijf"}};
function setLang(l){localStorage.setItem('lang',l);applyLang();}
function applyLang(){const l=localStorage.getItem('lang')||'de';const d=window.i18n[l]||window.i18n.de;document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.getAttribute('data-i18n');if(d[k]) el.textContent=d[k];});document.documentElement.lang=l;};applyLang();
// Drawer
function openDrawer(){document.getElementById('drawer').classList.add('open');document.getElementById('scrim').classList.add('show');}
function closeDrawer(){document.getElementById('drawer').classList.remove('open');document.getElementById('scrim').classList.remove('show');}
// Progress
(function(){const b=document.createElement('div');b.className='progress';document.body.appendChild(b);const f=()=>{const h=document.documentElement;const p=(h.scrollTop)/(h.scrollHeight-h.clientHeight||1);b.style.width=(p*100)+'%';};addEventListener('scroll',f,{passive:true});f();})();
// Floating contact
(function(){const w=document.createElement('div');w.className='fab';w.innerHTML=`<div class="fab-panel"><a class="fab-link" href="mailto:Karfiol@icloud.com?subject=Anfrage%20SkyInter-Log"><b>E-Mail</b> · Karfiol@icloud.com</a><a class="fab-link" href="https://wa.me/4917683449695?text=Hallo%20SkyInter-Log%20%E2%80%93%20ich%20habe%20eine%20Anfrage." target="_blank" rel="noopener"><b>WhatsApp</b> · +4917683449695</a></div><button class="fab-btn" aria-label="Kontakt">✉️</button>`;document.body.appendChild(w);w.querySelector('.fab-btn').addEventListener('click',()=>w.classList.toggle('open'));})();
// Sticky CTA
(function(){const bar=document.createElement('div');bar.className='sticky-cta';bar.innerHTML='<div class="cta-box"><div class="steps"><span class="step done">1</span><span class="step">2</span><span class="step">3</span><span class="step">4</span></div><strong>Projekt starten</strong><a href="mailto:Karfiol@icloud.com?subject=Projekt%20starten%20–%20SkyInter-Log">E-Mail</a><a href="https://wa.me/4917683449695?text=Hallo%20SkyInter-Log%20%E2%80%93%20ich%20habe%20eine%20Anfrage." target="_blank" rel="noopener">WhatsApp</a><a href="#" data-modal="contact">Kontakt</a></div>';document.body.appendChild(bar);const st=bar.querySelectorAll('.step');const prog=()=>{const h=document.documentElement;const p=(h.scrollTop)/(h.scrollHeight-h.clientHeight||1);st.forEach((el,i)=>el.classList.toggle('done',p>=i/3));};addEventListener('scroll',prog,{passive:true});prog();})();
// Contact Modal
(function(){const s=document.createElement('div');s.className='modal-scrim';s.innerHTML=`<div class="modal"><header><strong>Kontakt · SkyInter-Log</strong><button class="close">✕</button></header><div class="grid"><form name="modal-contact" method="POST" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="modal-contact"><p style="display:none"><label>Don’t fill this out: <input name="bot-field"></label></p><p><label>Name<br><input required name="name" style="width:100%"></label></p><p><label>E-Mail<br><input required type="email" name="email" style="width:100%"></label></p><p><label>Nachricht<br><textarea required name="message" rows="4" style="width:100%"></textarea></label></p><p><button class="btn pri" type="submit">Senden</button></p></form><div class="card"><h4>Direkt</h4><p><a href="mailto:Karfiol@icloud.com?subject=Anfrage%20SkyInter-Log">Karfiol@icloud.com</a><br><a href="https://wa.me/4917683449695?text=Hallo%20SkyInter-Log%20%E2%80%93%20ich%20habe%20eine%20Anfrage." target="_blank" rel="noopener">+4917683449695 (WhatsApp)</a></p></div></div></div>`;document.body.appendChild(s);const c=()=>s.classList.remove('show');s.addEventListener('click',e=>{if(e.target===s)c();});s.querySelector('.close').addEventListener('click',c);window.openContactModal=()=>s.classList.add('show');document.addEventListener('click',e=>{if(e.target.matches('[data-modal="contact"]')){e.preventDefault();openContactModal();}});})();
// Cookie with categories + Optionen
(function(){if(localStorage.getItem('cookie-v17')) return;const b=document.createElement('div');b.className='cookie-panel';b.innerHTML=`<strong>Datenschutz</strong><p>Diese Website verwendet Cookies und Dienste der unten stehenden Kategorien.</p>
<div><label><input type="checkbox" checked disabled> Erforderlich</label>
<label><input id="ck_stat" type="checkbox"> Statistik</label>
<label><input id="ck_mark" type="checkbox"> Marketing</label>
<label><input id="ck_soc" type="checkbox"> Social-Media Inhalte</label></div>
<div class="row">
  <a class="btn" href="impressum.html">Impressum</a>
  <a class="btn" href="privacy.html">Datenschutzerklärung</a>
  <button id="opt_out" class="btn">Optionale Cookies ablehnen</button>
  <button id="acc_all" class="btn pri">ALLE AKZEPTIEREN</button>
</div>`;document.body.appendChild(b);setTimeout(()=>b.classList.add('show'),350);
function save(all){localStorage.setItem('cookie-v17', JSON.stringify({ts:Date.now(),all,stat:document.getElementById('ck_stat').checked,mark:document.getElementById('ck_mark').checked,soc:document.getElementById('ck_soc').checked}));b.remove();}
b.querySelector('#acc_all').onclick=()=>save(true);
b.querySelector('#opt_out').onclick=()=>{document.getElementById('ck_stat').checked=false;document.getElementById('ck_mark').checked=false;document.getElementById('ck_soc').checked=false;save(false);};
})();
// Hero Parallax (video/clouds forward on scroll, backward when scrolling up)
(function(){
  const hero=document.querySelector('.hero'); if(!hero) return;
  const video=hero.querySelector('video.bg');
  const particles=hero.querySelector('canvas.particles');
  function onScroll(){
    const r=hero.getBoundingClientRect();
    const vh=window.innerHeight||1;
    // progress within hero: 0 (top in view) → 1 (scrolled past)
    const p=Math.max(0, Math.min(1, (vh - Math.max(0,r.top)) / (vh + r.height)));
    // map to -1..+1 around mid, so up/down reverses direction smoothly
    const centered = (p*2)-1; // -1..+1
    const y = centered*40; // pixel translate
    const scale = 1.04 + Math.abs(centered)*0.02;
    if(video){ video.style.transform=`translateY(${y}px) scale(${scale})`; }
    if(particles){ particles.style.transform=`translateY(${y*0.4}px)`; }
  }
  onScroll();
  addEventListener('scroll', onScroll, {passive:true});
  addEventListener('resize', onScroll, {passive:true});
})();
// Particles (Ethernet-like)
(function(){
  const hero=document.querySelector('.hero'); if(!hero) return;
  const c=document.createElement('canvas'); c.className='particles'; hero.querySelector('.layer-wrap')?.appendChild(c) || hero.prepend(c);
  const ctx=c.getContext('2d'); let w,h,px=window.devicePixelRatio||1;
  function size(){w=hero.clientWidth;h=hero.clientHeight; c.width=w*px; c.height=h*px; c.style.width=w+'px'; c.style.height=h+'px'; ctx.setTransform(px,0,0,px,0,0);}
  size(); addEventListener('resize',size,{passive:true});
  const N=120, nodes=[]; for(let i=0;i<N;i++){nodes.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6});}
  function step(){
    ctx.clearRect(0,0,w,h);
    for(const n of nodes){ n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>w) n.vx*=-1; if(n.y<0||n.y>h) n.vy*=-1; }
    for(let i=0;i<N;i++){ for(let j=i+1;j<N;j++){ const a=nodes[i],b=nodes[j]; const dx=a.x-b.x, dy=a.y-b.y; const d=Math.hypot(dx,dy); if(d<110){ const o=1-(d/110); ctx.strokeStyle='rgba(46,113,197,'+(0.12*o)+')'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } } }
    for(const n of nodes){ ctx.fillStyle='rgba(90,160,227,.88)'; ctx.beginPath(); ctx.arc(n.x,n.y,1.4,0,6.283); ctx.fill(); }
    requestAnimationFrame(step);
  } step();
})();
// Drag scroll for timeline
document.addEventListener('DOMContentLoaded',()=>{
  const tl=document.querySelector('.timeline'); if(!tl) return;
  let isDown=false,startX,scrollLeft;
  tl.addEventListener('mousedown',e=>{isDown=true;tl.classList.add('drag');startX=e.pageX - tl.offsetLeft;scrollLeft=tl.scrollLeft;});
  tl.addEventListener('mouseleave',()=>{isDown=false;tl.classList.remove('drag');});
  tl.addEventListener('mouseup',()=>{isDown=false;tl.classList.remove('drag');});
  tl.addEventListener('mousemove',e=>{if(!isDown)return; e.preventDefault(); const x=e.pageX - tl.offsetLeft; const walk=(x-startX)*1.2; tl.scrollLeft = scrollLeft - walk;});
});
// Year
(function(){const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();})();


/* V18.1 Cookie Consent + Direct Open */
(function(){
  const LS_KEY='sky_cookie_consent';
  function qs(s){return document.querySelector(s)}
  function ce(t,attrs){const el=document.createElement(t); if(attrs) Object.assign(el, attrs); return el;}
  function setConsent(val){ try{ localStorage.setItem(LS_KEY, JSON.stringify({val, ts: Date.now()})); }catch(e){} }
  function getConsent(){ try{ const o = JSON.parse(localStorage.getItem(LS_KEY)||'null'); return o && o.val; }catch(e){return null} }

  // Banner
  function ensureBanner(){
    if(qs('.cookie-banner')) return;
    const banner = ce('div'); banner.className='cookie-banner'; banner.setAttribute('role','dialog'); banner.setAttribute('aria-live','polite');
    banner.innerHTML = `
      <strong>Cookies & Datenschutz</strong>
      <p>Wir verwenden technisch notwendige Cookies und optional Analysecookies, um die Website zu verbessern. Details in der <a href="/privacy.html">Datenschutzerklärung</a>.</p>
      <div class="cookie-actions">
        <button class="btn" id="cookie-decline">Ablehnen</button>
        <button class="btn btn-primary" id="cookie-accept">Akzeptieren</button>
        <button class="btn" id="cookie-settings">Einstellungen</button>
      </div>
    `;
    document.body.appendChild(banner);
    banner.querySelector('#cookie-accept').addEventListener('click', ()=>{ setConsent('accepted'); hideBanner(); });
    banner.querySelector('#cookie-decline').addEventListener('click', ()=>{ setConsent('declined'); hideBanner(); });
    banner.querySelector('#cookie-settings').addEventListener('click', openCookieModal);
  }
  function showBanner(){ const b=qs('.cookie-banner'); if(b){ b.classList.add('show'); }}
  function hideBanner(){ const b=qs('.cookie-banner'); if(b){ b.classList.remove('show'); }}

  // Modal
  function ensureModal(){
    if(qs('#cookie-modal')) return;
    const overlay = ce('div'); overlay.className='modal'; overlay.id='cookie-modal'; overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-modal','true');
    overlay.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <h3>Cookie-Einstellungen</h3>
          <button class="modal-close" aria-label="Schließen">&times;</button>
        </div>
        <div class="modal-body">
          <p>Wähle aus, welche optionalen Cookies wir setzen dürfen. Technisch notwendige Cookies setzen wir immer.</p>
          <label style="display:flex;gap:8px;align-items:center;margin-top:8px;"><input type="checkbox" id="opt-analytics"> Analytics erlauben</label>
          <p style="margin-top:10px;">Mehr Infos in unserer <a href="/privacy.html">Datenschutzerklärung</a>.</p>
          <div class="cookie-actions">
            <button class="btn" id="modal-decline">Ablehnen</button>
            <button class="btn btn-primary" id="modal-save">Speichern</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) closeCookieModal(); });
    overlay.querySelector('.modal-close').addEventListener('click', closeCookieModal);
    overlay.querySelector('#modal-decline').addEventListener('click', ()=>{ setConsent('declined'); closeCookieModal(); });
    overlay.querySelector('#modal-save').addEventListener('click', ()=>{ setConsent(qs('#opt-analytics').checked ? 'accepted' : 'declined'); closeCookieModal(); });
  }
  function openCookieModal(){ ensureModal(); qs('#cookie-modal').classList.add('show'); }
  function closeCookieModal(){ const m=qs('#cookie-modal'); if(m){ m.classList.remove('show'); } }
  window.openCookieBanner = function(){ ensureBanner(); showBanner(); }
  window.openCookieModal = openCookieModal;

  // Direct open triggers via hash or query
  function initDirectOpen(){
    const h = location.hash.toLowerCase();
    const q = new URLSearchParams(location.search);
    if(h === '#cookies' || h === '#cookie' || q.get('open')==='cookies'){ ensureBanner(); showBanner(); }
    if(h === '#datenschutz' || q.get('open')==='privacy'){ location.pathname !== '/privacy.html' && (window.location.href = '/privacy.html'); }
  }

  // Footer link wiring (if present)
  function wireFooterLinks(){
    const cookieLinks = Array.from(document.querySelectorAll('a[href="#cookies"], a[href="#cookie-settings"], a[data-open="cookies"]'));
    cookieLinks.forEach(a => a.addEventListener('click', (e)=>{ e.preventDefault(); ensureModal(); openCookieModal(); }));
  }

  // Init
  document.addEventListener('DOMContentLoaded', ()=>{
    ensureBanner();
    wireFooterLinks();
    if(!getConsent()){ showBanner(); }
    initDirectOpen();
  });
})();

// V18.2: Expose consent setter and wire policy page buttons
(function(){
  const LS_KEY='sky_cookie_consent';
  function setConsent(val){ try{ localStorage.setItem(LS_KEY, JSON.stringify({val, ts: Date.now()})); }catch(e){} }
  function hideBanner(){ const b=document.querySelector('.cookie-banner'); if(b){ b.classList.remove('show'); } }
  window.setCookieConsent = function(val){ setConsent(val); hideBanner(); };

  document.addEventListener('DOMContentLoaded', ()=>{
    const acc = document.getElementById('policy-accept');
    const dec = document.getElementById('policy-decline');
    if(acc){ acc.addEventListener('click', ()=> window.setCookieConsent('accepted')); }
    if(dec){ dec.addEventListener('click', ()=> window.setCookieConsent('declined')); }
  });
})();


// V18.4: Cloud background controls on Digitalisierung page
document.addEventListener('DOMContentLoaded', ()=>{
  const clouds = document.getElementById('clouds-bg');
  if(!clouds) return;
  const back = document.getElementById('cloud-back');
  const fwd = document.getElementById('cloud-forward');
  function setForward(dir){
    if(dir === 'forward'){ clouds.classList.add('forward'); }
    else { clouds.classList.remove('forward'); }
  }
  back && back.addEventListener('click', ()=> setForward('back'));
  fwd && fwd.addEventListener('click', ()=> setForward('forward'));
});


// V18.7: Page fade transitions & active nav
(function(){
  function isInternal(href){
    return href && href.startsWith('/') && href.endsWith('.html');
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    document.body.classList.add('page-enter');
    requestAnimationFrame(()=>document.body.classList.add('page-enter-active'));

    // Active nav highlight
    const path = location.pathname.replace(/\/index\.html$/, '/');
    document.querySelectorAll('.site-nav a[href]').forEach(a=>{
      const href = a.getAttribute('href');
      if(href === path || (path === '/' && href === '/index.html') || (href && href === location.pathname)){
        a.classList.add('active'); a.setAttribute('aria-current','page');
      }
    });

    // Fade-out on internal nav
    document.addEventListener('click', (e)=>{
      const a = e.target.closest('a[href]');
      if(!a) return;
      const href = a.getAttribute('href');
      const target = a.getAttribute('target');
      if(isInternal(href) && !target && !a.hasAttribute('download')){
        e.preventDefault();
        document.body.classList.add('page-leave');
        setTimeout(()=>{ window.location.href = href; }, 180);
      }
    });
  });
})();


// V18.8: Rotating hero slogans + subtle mouse parallax
(function(){
  document.addEventListener('DOMContentLoaded', ()=>{
    // Slogans rotation
    const box = document.querySelector('#clouds-hero .hero-slogans');
    if(box){
      const items = Array.from(box.querySelectorAll('span'));
      let i = 0;
      function tick(){
        items.forEach(s=>s.classList.remove('active'));
        items[i % items.length].classList.add('active');
        i++;
      }
      if(items.length){
        tick();
        setInterval(tick, 4200);
      }
    }
    // Parallax
    const hero = document.getElementById('clouds-hero');
    if(hero){
      hero.addEventListener('mousemove', (e)=>{
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left)/r.width - .5;
        const y = (e.clientY - r.top)/r.height - .5;
        hero.style.setProperty('--tiltX', (y*4).toFixed(2)+'deg');
        hero.style.setProperty('--tiltY', (x*6).toFixed(2)+'deg');
        const btm = hero.querySelector('.brand-bottom img');
        if(btm){
          btm.style.transform = `perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg)`;
        }
      });
      hero.addEventListener('mouseleave', ()=>{
        const btm = hero.querySelector('.brand-bottom img');
        if(btm){ btm.style.transform = ''; }
      });
    }
  });
})();


// V20: hero particles + image rail duplication
(function(){
  document.addEventListener('DOMContentLoaded', ()=>{
    // Particles
    const hero = document.getElementById('clouds-hero');
    if(hero){
      const c = document.createElement('canvas'); c.className='particles'; hero.appendChild(c);
      const ctx = c.getContext('2d');
      let W=0,H=0, P=[];
      function resize(){ W= c.width = hero.clientWidth; H = c.height = hero.clientHeight; }
      window.addEventListener('resize', resize); resize();
      // build particles
      const N = Math.max(60, Math.floor((W*H)/25000));
      for(let i=0;i<N;i++){
        P.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, r: Math.random()*1.8+0.4, a: Math.random()*0.8+0.2});
      }
      function step(){
        ctx.clearRect(0,0,W,H);
        ctx.globalCompositeOperation='lighter';
        for(const p of P){
          p.x+=p.vx; p.y+=p.vy;
          if(p.x<-10) p.x=W+10; if(p.x>W+10) p.x=-10;
          if(p.y<-10) p.y=H+10; if(p.y>H+10) p.y=-10;
          ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
          const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
          g.addColorStop(0,'rgba(159,232,255,'+p.a+')');
          g.addColorStop(1,'rgba(47,140,255,0)');
          ctx.fillStyle=g; ctx.fill();
        }
        requestAnimationFrame(step);
      }
      step();
    }
    // Image rail: duplicate children for seamless scroll
    document.querySelectorAll('.image-rail .rail').forEach(rail=>{
      rail.innerHTML += rail.innerHTML;
    });
  });
})();


// V20: Overlay header scroll behavior + reveal on scroll
(function(){
  document.addEventListener('DOMContentLoaded', ()=>{
    const head = document.querySelector('.site-header');
    const onScroll = ()=>{
      if(!head) return;
      if(window.scrollY > 24) head.classList.add('scrolled'); else head.classList.remove('scrolled');
    };
    onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

    // Reveal
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    }, {threshold:.15});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  });
})();
