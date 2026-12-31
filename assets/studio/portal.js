'use strict';
(() => {
  const $ = (s, scope=document) => scope.querySelector(s);
  const all = (s, scope=document) => Array.from(scope.querySelectorAll(s));
  const root = document.documentElement;
  const header = $('header'), menu = $('#menu'), lang = $('#language');
  const hero = $('.sea');
  const reduced = () => root.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const changed = el => {
    if (!reduced() && el.animate) el.animate([
      {opacity:.2, translate:'0 8px'}, {opacity:1, translate:'0 0'}
    ],{duration:440,easing:'ease-out'});
    hero.dispatchEvent(new Event('sea-change'));
  };
  function language() {
    const en = root.dataset.lang === 'en';
    root.lang = en ? 'en' : 'zh-CN';
    document.title = en ? root.dataset.titleEn : root.dataset.titleZh;
    lang.setAttribute('aria-label', en ? '切换为中文' : 'Switch to English');
  }
  language();
  lang.addEventListener('click',() => {
    root.dataset.lang = root.dataset.lang === 'en' ? 'zh' : 'en';
    language();
    try { localStorage.setItem('tys-language',root.dataset.lang); } catch {}
  });
  function navOpen(value) {
    header.classList.toggle('open',value);
    menu.setAttribute('aria-expanded',String(value));
  }
  menu.addEventListener('click',()=>navOpen(!header.classList.contains('open')));
  document.addEventListener('click',e=>{
    if (!header.contains(e.target) || e.target.closest('a')) navOpen(false);
  });
  header.addEventListener('focusout',e=>{ if (!header.contains(e.relatedTarget)) navOpen(false); });
  document.addEventListener('keydown',e=>{
    if (e.key === 'Escape' && header.classList.contains('open')) { navOpen(false); menu.focus(); }
  });
  const sections = all('nav a[href^="#"]').map(link => [link,$(link.hash)]);
  function position() {
    header.classList.toggle('scrolled', scrollY > 30);
    const last = scrollY+innerHeight >= root.scrollHeight-3;
    const active = last ? sections.at(-1) : sections.filter(([,section])=>section.getBoundingClientRect().top <= innerHeight*.36).at(-1);
    for (const item of sections) {
      if (item === active) item[0].setAttribute('aria-current','location');
      else item[0].removeAttribute('aria-current');
    }
  }
  addEventListener('scroll',position,{passive:true});
  addEventListener('resize',position);
  position();

  function navigation(scope, step, swipeTarget=scope) {
    $('.prev',scope)?.addEventListener('click',()=>step(-1));
    $('.next',scope)?.addEventListener('click',()=>step(1));
    scope.addEventListener('keydown',e=>{
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1,true);
    });
    let start;
    swipeTarget.addEventListener('touchstart',e=>{
      start = e.touches.length === 1 ? e.touches[0] : null;
    },{passive:true});
    swipeTarget.addEventListener('touchend',e=>{
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX-start.clientX;
      const dy = e.changedTouches[0].clientY-start.clientY;
      if (Math.abs(dx) > Math.max(45,Math.abs(dy)*1.4)) step(dx<0?1:-1);
      start = null;
    },{passive:true});
  }

  const slides = all('.slide');
  if (slides.length) {
    let current = 0;
    navigation($('.showcase'),delta=>{
      const focus = slides[current].contains(document.activeElement);
      current = (current+delta+slides.length)%slides.length;
      slides.forEach((s,i)=>s.hidden=i!==current);
      $('.pager').classList.toggle('second',current===1);
      $('.count b').textContent = String(current+1).padStart(2,'0');
      if (focus) $('.button',slides[current]).focus({preventScroll:true});
      changed(slides[current]);
    });
  }

  const morphs = all('.tabs button');
  if (morphs.length) {
    let current = 0;
    const specimen = $('.collection .float img');
    function choose(i) {
      current = i;
      morphs.forEach((b,n)=>{
        b.setAttribute('aria-pressed',String(i===n));
        document.getElementById(b.getAttribute('aria-controls')).hidden = i!==n;
      });
      specimen.src = $('img',morphs[i]).src;
      specimen.alt = morphs[i].getAttribute('aria-label');
      changed(specimen);
    }
    morphs.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
    navigation($('.collection'),(delta,keyboard)=>{
      choose((current+delta+morphs.length)%morphs.length);
      if (keyboard) morphs[current].focus();
    });
  }

  for (const dialog of all('dialog')) {
    $('.close',dialog).addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{
      if (e.target!==dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    });
  }

  // No requests to Bilibili, including its player shell, until the viewer asks.
  const film = $('#film'), player = $('.player',film);
  all('[data-film]').forEach(link=>link.addEventListener('click',e=>{
    if (!film.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const embed = document.createElement('iframe');
    embed.title = $('#film-title').innerText;
    embed.allowFullscreen = true;
    embed.allow = 'fullscreen; picture-in-picture';
    embed.src = 'https://player.bilibili.com/player.html?bvid=BV1fhCUztE37&page=1&autoplay=0&danmaku=0';
    const pending = document.createElement('span');
    pending.setAttribute('role','status');
    pending.textContent = root.lang === 'en' ? 'Loading Bilibili player…' : '正在加载哔哩哔哩播放器…';
    embed.addEventListener('load',()=>pending.remove(),{once:true});
    film.showModal();
    player.replaceChildren(embed,pending);
  }));
  film.addEventListener('close',()=>player.replaceChildren());

  const gallery = $('#lightbox');
  if (gallery) {
    const photos = all('.shot');
    let index = 0;
    const big = $('.full-shot');
    function show(i) {
      index = i;
      const thumb = $('img',photos[i]);
      big.src = thumb.src;
      big.alt = thumb.alt;
      $('#shot-index').textContent = (i+1)+' / '+photos.length;
      $('#shot-caption').textContent = $('.caption',photos[i]).innerText.replace(/\s*\n\s*/g,' · ');
    }
    photos.forEach((el,i)=>el.addEventListener('click',()=>{ show(i); gallery.showModal(); }));
    navigation(gallery,delta=>show((index+delta+photos.length)%photos.length),big);
  }
})();
