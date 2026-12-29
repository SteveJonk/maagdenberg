(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sticky header */
  var header = document.getElementById('siteHeader');
  /* slide-in menu */
  var burger = document.getElementById('burger'),
      nav    = document.getElementById('mobileNav'),
      scrim  = document.getElementById('navScrim'),
      close  = document.getElementById('navClose'),
      lastFocus = null;

  function setMenu(open){
    if (open) {
      lastFocus = document.activeElement;
      nav.hidden = false; scrim.hidden = false;
      requestAnimationFrame(function(){ nav.classList.add('open'); scrim.classList.add('open'); });
      document.body.classList.add('nav-lock');
      setTimeout(function(){ close.focus({ preventScroll: true }); }, 60);
    } else {
      nav.classList.remove('open'); scrim.classList.remove('open');
      document.body.classList.remove('nav-lock');
      var done = function(){ if (!nav.classList.contains('open')) { nav.hidden = true; scrim.hidden = true; } };
      reduce ? done() : setTimeout(done, 450);
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  }
  burger.addEventListener('click', function(){ setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  close.addEventListener('click', function(){ setMenu(false); });
  scrim.addEventListener('click', function(){ setMenu(false); });
  nav.addEventListener('click', function(e){ if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false);
    if (e.key === 'Tab' && nav.classList.contains('open')) {
      var f = nav.querySelectorAll('a[href], button');
      if (!f.length) return;
      var first = f[0], last = f[f.length-1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* reveal on scroll */
  var els = [].slice.call(document.querySelectorAll('.reveal, .reveal-scale, .reveal-img, .stagger'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: .1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function(el){ io.observe(el); });
  } else {
    els.forEach(function(el){ el.classList.add('in'); });
  }

  /* header shadow + gentle drift on the decorative shapes */
  var drifters = [].slice.call(document.querySelectorAll('[data-drift]'));
  var ticking = false;
  function onScroll(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      var y = window.scrollY || 0;
      header.classList.toggle('shadow-[0_6px_24px_rgba(17,35,112,.1)]', y > 16);
      if (!reduce) {
        for (var i=0;i<drifters.length;i++){
          var el = drifters[i], r = el.getBoundingClientRect();
          if (r.bottom > -300 && r.top < window.innerHeight + 300) {
            var k = parseFloat(el.getAttribute('data-drift')) || 0;
            el.style.transform = 'translate3d(0,' + ((window.innerHeight - r.top) * k).toFixed(1) + 'px,0)';
          }
        }
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* naar desktopbreedte: mobiel menu sluiten */
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function(e){
    if (e.matches && nav.classList.contains('open')) setMenu(false);
  });

  /* dropdown Diensten */
  var dd = document.querySelector('.dd'), ddBtn = dd.querySelector('button');
  function setDd(open){
    dd.classList.toggle('open', open);
    ddBtn.setAttribute('aria-expanded', open);
  }
  ddBtn.addEventListener('click', function(){ setDd(!dd.classList.contains('open')); });
  dd.addEventListener('focusout', function(e){ if (!dd.contains(e.relatedTarget)) setDd(false); });
  document.addEventListener('click', function(e){ if (!dd.contains(e.target)) setDd(false); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && dd.classList.contains('open')) { setDd(false); ddBtn.focus(); }
  });

  /* fiscale kalender: eerstvolgende datum markeren */
  var today = new Date(); today.setHours(0,0,0,0);
  [].slice.call(document.querySelectorAll('.deadline')).some(function(el){
    var p = el.getAttribute('data-date').split('-');
    if (new Date(p[0], p[1]-1, p[2]) < today) return false;
    el.classList.add('next'); return true;
  });

  /* Voorbeeldformulier: er wordt nog niets verstuurd.
     Koppel hier de echte verzending voordat de site live gaat. */
  var form = document.getElementById('form');
  if (form) {
    var onderwerp = form.getAttribute('data-onderwerp');
    if (onderwerp) form.elements.onderwerp.value = onderwerp;
    form.addEventListener('submit', function(e){ e.preventDefault(); window.location.href = 'bedankt.html'; });
  }
})();
