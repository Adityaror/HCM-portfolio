export function initFluxcore() {

/* ---- SPA ANCHOR SMOOTH SCROLL & MENU CLOSE ---- */
try {
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var hash = a.getAttribute('href');
    if (!hash || hash === '#') return;
    var target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var nav = document.getElementById('fx-nav');
      if (nav) nav.classList.remove('is-open');
      var burger = document.getElementById('fxBurger');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    }
  });
} catch (e) { console.warn("Anchor scroll error:", e); }


/* ---- HERO VIDEO ENSURE AUTOPLAY ---- */
try {
  var v = document.querySelector('.fca-hero__video');
  if (v) {
    v.muted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('autoplay', '');
    v.setAttribute('loop', '');
    var dataSrc = v.getAttribute('data-src');
    if (dataSrc && !v.src) {
      v.src = dataSrc;
    }
    v.play().catch(function () {});
  }
} catch (e) { console.warn("Hero video error:", e); }


/* ---- REVEAL SAFEGUARD (NEVER INVISIBLE) ---- */
try {
  setTimeout(function () {
    document.querySelectorAll('.fca-split-heading, .fca-reveal, .fsvc-split, .fsvc-rise, .fwk-rise, .fca-fade').forEach(function (el) {
      el.classList.add('is-visible', 'is-in');
    });
    document.querySelectorAll('.fsvc__circle').forEach(function (c) {
      c.classList.add('is-in', 'is-drawn');
    });
  }, 500);
} catch (e) { console.warn("Reveal safeguard error:", e); }



/* ---- SCRIPT 9 ---- */
try {

(function initFcaHeadingAnimation(){
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initFcaHeadingAnimation);return}
var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches,onIntro=window.__fcaOnIntro||function(cb){cb()};
function splitHeadingWords(el){
if(el.getAttribute('data-fca-split')==='done')return;
el.setAttribute('data-fca-split','done');
var baseDelay=el.hasAttribute('data-fca-delay')?(parseInt(el.getAttribute('data-fca-delay'),10)||0):(el.closest('.fca-hero')?160:0),step=parseInt(el.getAttribute('data-fca-step'),10)||45,lines=el.innerHTML.split(/<br\s*\/?>/i),wordIndex=0;
var built=lines.map(function(line){var words=line.trim().split(/\s+/).filter(Boolean);return words.map(function(word){var span='<span class="fca-word"><span class="fca-word-inner" style="transition-delay:'+(baseDelay+wordIndex*step)+'ms">'+word+'</span></span>';wordIndex++;return span}).join(' ')});
el.innerHTML=built.join(' <br> ')}
var headings=Array.prototype.slice.call(document.querySelectorAll('.fca-split-heading'));
if(reduceMotion){headings.forEach(function(h){h.classList.add('is-visible')});return}
headings.forEach(function(h){splitHeadingWords(h)});
if(!headings.length)return;
function fixBreakSpaces(){headings.forEach(function(h){Array.prototype.forEach.call(h.querySelectorAll('br'),function(br){var prev=br.previousSibling,next=br.nextSibling;if(!prev||prev.nodeType!==3||!/\s$/.test(prev.nodeValue))br.parentNode.insertBefore(document.createTextNode(' '),br);if(!next||next.nodeType!==3||!/^\s/.test(next.nodeValue))br.parentNode.insertBefore(document.createTextNode(' '),br.nextSibling)})})}
fixBreakSpaces();
[200,800,2200].forEach(function(ms){setTimeout(fixBreakSpaces,ms)});
window.addEventListener('load',fixBreakSpaces);
function reveal(el){if(!el.classList.contains('is-visible')){el.classList.add('is-visible')}}
onIntro(function(){
if('IntersectionObserver' in window){var headingIO=new IntersectionObserver(function(entries,observer){entries.forEach(function(entry){if(entry.isIntersecting){reveal(entry.target);observer.unobserve(entry.target)}})},{threshold:.4});headings.forEach(function(h){headingIO.observe(h)})}else{headings.forEach(function(h){reveal(h)})}
headings.forEach(function(h){var rect=h.getBoundingClientRect();if(rect.top<window.innerHeight&&rect.bottom>0){reveal(h)}});
setTimeout(function(){headings.forEach(function(h){reveal(h)})},2000)})
})();

} catch (e) { console.warn("Health Craft Media script 9 error:", e); }

/* ---- SCRIPT 10 ---- */
try {

(function(){
var v=document.querySelector('.fca-hero__video');
if(!v)return;
v.muted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');
var conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection,saveData=!!(conn&&(conn.saveData||/(^|-)2g$/.test(conn.effectiveType||''))),reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,loaded=false;
function tryPlay(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
function attach(){if(loaded||saveData||reduce)return;var src=(window.innerWidth<=700&&v.getAttribute('data-src-mobile'))||v.getAttribute('data-src');if(!src)return;loaded=true;v.src=src;v.load();tryPlay()}
if(document.readyState==='complete'){setTimeout(attach,0)}else{window.addEventListener('load',attach)}
setTimeout(attach,4000);
if('IntersectionObserver' in window){new IntersectionObserver(function(entries){entries.forEach(function(e){if(!loaded)return;if(e.isIntersecting)tryPlay();else v.pause()})}).observe(v)}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&loaded)tryPlay()});
['touchstart','click','scroll'].forEach(function(evt){window.addEventListener(evt,function once(){if(loaded)tryPlay();window.removeEventListener(evt,once)},{passive:true})});
})();

} catch (e) { console.warn("Health Craft Media script 10 error:", e); }

/* ---- SCRIPT 11 ---- */
try {

  (function () {
    var section = document.querySelector('.fca-who');
    if (!section) return;
    var els = section.querySelectorAll('.fca-reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.15 });
      els.forEach(function (el) { io.observe(el); });
    }
  })();

} catch (e) { console.warn("Health Craft Media script 11 error:", e); }

/* ---- SCRIPT 12 ---- */
try {

  (function () {
    if (window.__fcaGlobalEnhanced) return;
    window.__fcaGlobalEnhanced = true;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isFinePointer = window.matchMedia('(pointer: fine)').matches;

    function splitHeadingWords(el) {
      if (el.getAttribute('data-fca-split') === 'done') return;
      el.setAttribute('data-fca-split', 'done');
      var lines = el.innerHTML.split(/<br\s*\/?>/i);
      var wordIndex = 0;
      var built = lines.map(function (line) {
        var words = line.trim().split(/\s+/).filter(Boolean);
        return words.map(function (word) {
          var span = '<span class="fca-word"><span class="fca-word-inner" style="transition-delay:' +
            (wordIndex * 45) + 'ms">' + word + '</span></span>';
          wordIndex++;
          return span;
        }).join(' ');
      });
      el.innerHTML = built.join('<br>');
    }

    var headings = Array.prototype.slice.call(document.querySelectorAll('.fca-split-heading'));
    if (reduceMotion) {
      headings.forEach(function (h) { h.classList.add('is-visible'); });
    } else {
      headings.forEach(function (h) { splitHeadingWords(h); });
      if (headings.length) {
        if ('IntersectionObserver' in window) {
          var headingIO = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
            });
          }, { threshold: 0.4 });
          headings.forEach(function (h) { headingIO.observe(h); });
        } else {
          headings.forEach(function (h) { h.classList.add('is-visible'); });
        }
      }
    }

    if (!reduceMotion && isFinePointer) {
      var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('.fca-parallax'));
      if (parallaxEls.length) {
        var pTicking = false;
        var updateParallax = function () {
          pTicking = false;
          var vh = window.innerHeight;
          parallaxEls.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            var offset = ((rect.top + rect.height / 2) - vh / 2) / vh;
            var speed = parseFloat(el.getAttribute('data-speed')) || 0.1;
            el.style.transform = 'translateY(' + (offset * speed * 100) + 'px)';
          });
        };
        window.addEventListener('scroll', function () {
          if (!pTicking) { pTicking = true; requestAnimationFrame(updateParallax); }
        }, { passive: true });
        window.addEventListener('resize', updateParallax);
        updateParallax();
      }
    }
  })();

} catch (e) { console.warn("Health Craft Media script 12 error:", e); }

/* ---- SCRIPT 13 ---- */
try {

  (function () {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    Array.prototype.forEach.call(document.querySelectorAll('.fsvc'), function (root) {
      if (root.getAttribute('data-fsvc') === 'ready') return;
      root.setAttribute('data-fsvc', 'ready');

      var h = root.querySelector('.fsvc-split');
      if (h) {
        var n = 0;
        h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(function (line) {
          return line.trim().split(/\s+/).filter(Boolean).map(function (w) {
            return '<span class="fsvc-w"><span style="--n:' + (n++) + '">' + w + '</span></span>';
          }).join(' ');
        }).join('<br>');
      }

      var targets = root.querySelectorAll('.fsvc-split, .fsvc-rise');
      if (!('IntersectionObserver' in window) || still) {
        Array.prototype.forEach.call(targets, function (el) { el.classList.add('is-in'); });
      } else {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
          });
        }, { threshold: 0.2 });
        Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
      }

      var circles = Array.prototype.slice.call(root.querySelectorAll('.fsvc__circle'));
      var diagram = root.querySelector('.fsvc__diagram');
      if (!diagram || !circles.length) return;
      function showAll() { circles.forEach(function (c) { c.classList.add('is-in', 'is-drawn'); }); }
      if (!('IntersectionObserver' in window) || still) { showAll(); return; }
      root.classList.add('is-js');
      var io2 = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io2.disconnect();
        circles.forEach(function (c, i) {
          c.classList.add('is-in');
          setTimeout(function () { c.classList.add('is-drawn'); }, 700 + i * 160);
        });
      }, { threshold: 0.3 });
      io2.observe(diagram);
    });
  })();

} catch (e) { console.warn("Health Craft Media script 13 error:", e); }

/* ---- SCRIPT 14 ---- */
try {

  (function () {
    var root = document.querySelector('.fca-approach');
    if (!root) return;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* heading: split into words */
    var h = root.querySelector('.fca-split');
    var n = 0;
    h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="fca-word"><span style="--w:' + (n++) + '">' + w + '</span></span>';
    }).join(' ');

    var intro = root.querySelectorAll('.fca-split, .fca-fade');
    if (!('IntersectionObserver' in window) || still) {
      Array.prototype.forEach.call(intro, function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.25 });
      Array.prototype.forEach.call(intro, function (el) { io.observe(el); });
    }

    var cards = Array.prototype.slice.call(root.querySelectorAll('.fca-card'));
    if (still) {
      cards.forEach(function (c) { c.classList.add('is-in'); });
      return;
    }

    /* pointer spotlight (mouse / trackpad only) */
    if (window.matchMedia('(pointer: fine)').matches) {
      Array.prototype.forEach.call(root.querySelectorAll('.fca-card__face'), function (face) {
        face.addEventListener('pointermove', function (e) {
          var r = face.getBoundingClientRect();
          face.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          face.style.setProperty('--my', (e.clientY - r.top) + 'px');
          face.classList.add('is-hot');
        });
        face.addEventListener('pointerleave', function () { face.classList.remove('is-hot'); });
      });
    }

    /* scroll-driven stacking inside the pinned stage */
    var track = root.querySelector('.fca-track');
    var pin = root.querySelector('.fca-pin');
    var N = cards.length;
    var mode = 'fixed', checked = false;
    var ticking = false;
    function clamp(v) { return Math.min(1, Math.max(0, v)); }

    function update() {
      ticking = false;
      var vh = window.innerHeight;
      var rect = track.getBoundingClientRect();
      var total = track.offsetHeight - vh;
      var p = clamp(-rect.top / total) * (N - 1);   // 0 .. N-1

      /* pin the stage: fixed while the track spans the viewport, then hand back to the page */
      if (mode === 'fixed') {
        if (rect.top > 0) {
          pin.classList.remove('is-fixed', 'is-end');
          pin.style.left = ''; pin.style.width = '';
        } else if (rect.bottom < vh) {
          pin.classList.remove('is-fixed');
          pin.classList.add('is-end');
          pin.style.left = ''; pin.style.width = '';
        } else {
          pin.classList.remove('is-end');
          pin.classList.add('is-fixed');
          /* match the widget's column so a boxed Elementor container doesn't shift the layout */
          pin.style.left = rect.left.toFixed(1) + 'px';
          pin.style.width = rect.width.toFixed(1) + 'px';
          if (!checked) {
            checked = true;
            /* a transformed ancestor breaks position: fixed, so fall back to translating the stage */
            if (Math.abs(pin.getBoundingClientRect().top) > 1) {
              mode = 'shift';
              pin.classList.remove('is-fixed', 'is-end');
              pin.style.left = ''; pin.style.width = '';
            }
          }
        }
      }
      if (mode === 'shift') {
        pin.style.transform = 'translate3d(0,' + (clamp(-rect.top / total) * total).toFixed(1) + 'px,0)';
      }

      cards.forEach(function (card, k) {
        var local = k === 0 ? 1 : clamp(p - (k - 1));              // how far card k has slid in
        var eased = 1 - Math.pow(1 - local, 3);
        var covered = k < N - 1 ? clamp(p - k) : 0;                // how far card k+1 covers card k
        card.style.setProperty('--ty', ((1 - eased) * vh).toFixed(1) + 'px');
        card.style.setProperty('--s', (1 - covered * 0.05).toFixed(4));
        card.style.setProperty('--o', (1 - covered).toFixed(3));
        if (!card.classList.contains('is-in')) {
          var arrive = k === 0 ? rect.top < vh * 0.6 : local > 0.3;
          if (arrive) card.classList.add('is-in');
        }
      });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

} catch (e) { console.warn("Health Craft Media script 14 error:", e); }

/* ---- SCRIPT 15 ---- */
try {

  (function () {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia('(pointer: fine)').matches;
    function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

    Array.prototype.forEach.call(document.querySelectorAll('.fwk'), function (root) {
      if (root.getAttribute('data-fwk') === 'ready') return;
      root.setAttribute('data-fwk', 'ready');

      var h = root.querySelector('.fwk-split');
      if (h) {
        var n = 0;
        h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(function (line) {
          return line.trim().split(/\s+/).filter(Boolean).map(function (w) {
            return '<span class="fwk-w"><span style="--n:' + (n++) + '">' + w + '</span></span>';
          }).join(' ');
        }).join('<br>');
      }

      Array.prototype.forEach.call(root.querySelectorAll('.fwk__item'), function (it) {
        var nm = it.querySelector('.fwk__name');
        if (!nm) return;
        var label = nm.textContent.trim();
        function setTitles() {
          Array.prototype.forEach.call(it.querySelectorAll('.fwk__thumb, .fwk__thumb img'), function (el) {
            if (el.getAttribute('title') !== label) el.setAttribute('title', label);
          });
        }
        setTitles();
        window.addEventListener('load', setTitles);
        setTimeout(setTitles, 1500);
        if ('MutationObserver' in window) {
          new MutationObserver(setTitles).observe(it, { attributes: true, attributeFilter: ['title'], subtree: true });
        }
      });

      var reveal = root.querySelectorAll('.fwk-split, .fwk-rise, .fwk__item');
      if (!('IntersectionObserver' in window) || still) {
        Array.prototype.forEach.call(reveal, function (el) { el.classList.add('is-in'); });
      } else {
        root.classList.add('is-js');
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
          });
        }, { threshold: 0.15 });
        Array.prototype.forEach.call(reveal, function (el) { io.observe(el); });
      }
      if (still) return;

      if (fine) {
        Array.prototype.forEach.call(root.querySelectorAll('.fwk__thumb'), function (t) {
          t.addEventListener('pointermove', function (e) {
            var r = t.getBoundingClientRect();
            t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            t.style.setProperty('--my', (e.clientY - r.top) + 'px');
            t.classList.add('is-hover');
          });
          t.addEventListener('pointerleave', function () { t.classList.remove('is-hover'); });
        });
      }

      var items = Array.prototype.slice.call(root.querySelectorAll('.fwk__item')).map(function (el) {
        return { el: el, thumb: el.querySelector('.fwk__thumb'), img: el.querySelector('.fwk__thumb img'), right: el.classList.contains('fwk__item--right') };
      });
      var near = true, last = 0;
      function ease(cur, target, k) {
        if (cur === null) return target;
        var d = target - cur;
        return Math.abs(d) < 0.0004 ? target : cur + d * k;
      }
      function update(now) {
        var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
        last = now;
        var kCard = 1 - Math.exp(-dt * 5);
        var kImg  = 1 - Math.exp(-dt * 7);
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var dist = Math.min(window.innerWidth * 0.5, 560);
        items.forEach(function (it) {
          var r = it.thumb.getBoundingClientRect();
          var t = clamp(((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
          it.t = ease(it.t === undefined ? null : it.t, t, kImg);
          it.img.style.transform = 'translate3d(0,' + (-it.t * r.height * 0.125).toFixed(2) + 'px,0) scale(' + (1.03 + 0.07 * Math.abs(it.t)).toFixed(4) + ')';

          var top = it.el.getBoundingClientRect().top;
          var q = clamp((vh * 1.0 - top) / (vh * 0.8), 0, 1);
          var target = q * q * (3 - 2 * q);
          it.p = ease(it.p === undefined ? null : it.p, target, kCard);
          var p = it.p;
          if (p >= 0.9995) {
            if (it.on) { it.el.style.transform = ''; it.el.style.opacity = ''; it.on = false; }
          } else {
            var side = it.right ? 1 : -1;
            it.el.style.transform = 'translate3d(' + (side * (1 - p) * dist).toFixed(2) + 'px,0,0) rotate(' + (side * (1 - p) * 1.5).toFixed(3) + 'deg) scale(' + (0.94 + 0.06 * p).toFixed(4) + ')';
            it.el.style.opacity = clamp(p * 1.25, 0, 1).toFixed(3);
            it.on = true;
          }
        });
      }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) { near = entries[0].isIntersecting; update(performance.now()); }, { rootMargin: '300px 0px 300px 0px' }).observe(root);
      }
      requestAnimationFrame(function loop(now) { if (near) update(now); requestAnimationFrame(loop); });
    });
  })();

} catch (e) { console.warn("Health Craft Media script 15 error:", e); }

/* ---- SCRIPT 16 ---- */
try {

  (function () {
    var section = document.querySelector('.fca-testi');
    if (!section) return;

    /* Initials fallback: if a photo is missing or fails to load, show name initials */
    function makeInitials(name) {
      var parts = (name || '').trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return '';
      var first = parts[0].charAt(0);
      var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
      return (first + last).toUpperCase();
    }

    function swapToInitials(img) {
      if (!img || !img.parentNode) return;
      var span = document.createElement('span');
      span.className = 'fca-testi__initials';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = makeInitials(img.getAttribute('alt'));
      img.parentNode.replaceChild(span, img);
    }

    section.querySelectorAll('.fca-testi__photo img').forEach(function (img) {
      var src = img.getAttribute('src');
      if (!src || !src.trim()) {
        swapToInitials(img);
        return;
      }
      img.addEventListener('error', function () { swapToInitials(img); });
      if (img.complete && img.naturalWidth === 0) swapToInitials(img);
    });

    /* Entrance animation */
    var els = section.querySelectorAll('.fca-reveal');
    if (els.length) {
      if (!('IntersectionObserver' in window)) {
        els.forEach(function (el) { el.classList.add('is-visible'); });
      } else {
        var io = new IntersectionObserver(function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 });
        els.forEach(function (el) { io.observe(el); });
      }
    }

    /* Slider */
    var track = section.querySelector('.fca-testi__track-wrap');
    var prevBtn = section.querySelector('.fca-testi__arrow--prev');
    var nextBtn = section.querySelector('.fca-testi__arrow--next');
    var cards = section.querySelectorAll('.fca-testi__card');
    if (!track || !cards.length) return;

    var trackInner = section.querySelector('.fca-testi__track');

    function slideStep() {
      var card = cards[0];
      var style = window.getComputedStyle(trackInner);
      var gap = parseFloat(style.gap) || 24;
      return card.getBoundingClientRect().width + gap;
    }

    function updateEdgePadding() {
      var wrapWidth = track.clientWidth;
      var cardWidth = cards[0].getBoundingClientRect().width;
      var side = Math.max((wrapWidth - cardWidth) / 2, 0);
      trackInner.style.paddingLeft = side + 'px';
      trackInner.style.paddingRight = side + 'px';
    }

    function updateArrowState() {
      var maxScroll = track.scrollWidth - track.clientWidth - 2;
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= maxScroll;
    }

    function updateActiveCard() {
      var wrapRect = track.getBoundingClientRect();
      var wrapCenter = wrapRect.left + wrapRect.width / 2;
      var closest = null;
      var closestDist = Infinity;

      cards.forEach(function (card) {
        var rect = card.getBoundingClientRect();
        var cardCenter = rect.left + rect.width / 2;
        var dist = Math.abs(cardCenter - wrapCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closest = card;
        }
      });

      cards.forEach(function (card) {
        card.classList.toggle('is-active', card === closest);
      });
    }

    prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -slideStep(), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: slideStep(), behavior: 'smooth' });
    });

    var scrollTicking = false;
    track.addEventListener('scroll', function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(function () {
          updateArrowState();
          updateActiveCard();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }, { passive: true });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        updateEdgePadding();
        updateArrowState();
        updateActiveCard();
      }, 100);
    });

    updateEdgePadding();
    updateArrowState();
    updateActiveCard();

    /* Mouse drag-to-scroll (desktop) */
    var isDown = false;
    var dragStartX = 0;
    var scrollStartX = 0;
    var dragMoved = false;

    track.addEventListener('mousedown', function (e) {
      isDown = true;
      dragMoved = false;
      track.classList.add('is-dragging');
      dragStartX = e.pageX;
      scrollStartX = track.scrollLeft;
    });

    window.addEventListener('mouseup', function () {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
      /* Snap to nearest card after a free drag */
      window.requestAnimationFrame(function () {
        var wrapRect = track.getBoundingClientRect();
        var wrapCenter = wrapRect.left + wrapRect.width / 2;
        var closest = null;
        var closestDist = Infinity;
        cards.forEach(function (card) {
          var rect = card.getBoundingClientRect();
          var dist = Math.abs((rect.left + rect.width / 2) - wrapCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closest = card;
          }
        });
        if (closest) {
          closest.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    });

    window.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      var delta = e.pageX - dragStartX;
      if (Math.abs(delta) > 3) dragMoved = true;
      track.scrollLeft = scrollStartX - delta;
    });

    /* Prevent accidental link/button clicks right after a drag */
    track.addEventListener('click', function (e) {
      if (dragMoved) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  })();

} catch (e) { console.warn("Health Craft Media script 16 error:", e); }

/* ---- SCRIPT 19 ---- */
try {

  (function () {
    var section = document.querySelector('.fca-faq');
    if (!section) return;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function splitHeadingWords(el) {
      if (el.getAttribute('data-fca-split') === 'done') return;
      el.setAttribute('data-fca-split', 'done');
      var lines = el.innerHTML.split(/<br\s*\/?>/i), w = 0;
      el.innerHTML = lines.map(function (line) {
        return line.trim().split(/\s+/).filter(Boolean).map(function (word) {
          return '<span class="fca-word"><span class="fca-word-inner" style="transition-delay:' + (w++ * 45) + 'ms">' + word + '</span></span>';
        }).join(' ');
      }).join('<br>');
    }

    var headings = section.querySelectorAll('.fca-split-heading');
    var reveals = section.querySelectorAll('.fca-reveal');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      headings.forEach(function (h) { h.classList.add('is-visible'); });
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      headings.forEach(splitHeadingWords);
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
        });
      }, { threshold: 0.15 });
      Array.prototype.slice.call(headings).concat(Array.prototype.slice.call(reveals)).forEach(function (el) { io.observe(el); });
    }

    /* accordion: one open at a time, click again to close */
    var items = Array.prototype.slice.call(section.querySelectorAll('.fca-faq__item'));
    items.forEach(function (item) {
      item.querySelector('.fca-faq__q').addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        items.forEach(function (it) {
          var on = it === item && open;
          it.classList.toggle('is-open', on);
          it.querySelector('.fca-faq__q').setAttribute('aria-expanded', on);
        });
      });
    });
  })();

} catch (e) { console.warn("Health Craft Media script 19 error:", e); }

/* ---- SCRIPT 22 ---- */
try {

(function(){
  var root = document.querySelector('.fxb-footer');
  if(!root) return;

  var copyBtn = root.querySelector('.fxb-copy');
  if(copyBtn){
    copyBtn.addEventListener('click', function(e){
      e.preventDefault();
      var text = copyBtn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function(){
          copyBtn.classList.add('fxb-copied');
          setTimeout(function(){ copyBtn.classList.remove('fxb-copied'); }, 1600);
        }).catch(function(){ console.warn('Clipboard copy failed'); });
      }
    });
  }
})();

} catch (e) { console.warn("Health Craft Media script 22 error:", e); }

/* ---- NAV BURGER TOGGLE ---- */
try {
  var burger = document.getElementById('fxBurger');
  var nav = document.getElementById('fx-nav');
  if (burger && nav) {
    burger.addEventListener('click', function() {
      var expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('is-open');
    });
  }
} catch (e) { console.warn("Nav burger error:", e); }

}
