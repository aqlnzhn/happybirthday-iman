/* ============================================
   SHARED SCRIPT — used by all pages
   ============================================ */

/* Staggers a fade-up reveal across matched elements.
   Call after the page's content is in the DOM, e.g.:
   animateText('.eyebrow, h1, .hero-sub'); */
function animateText(selector, baseDelay, step) {
  var els = document.querySelectorAll(selector);
  baseDelay = baseDelay || 150;
  step = step || 160;
  els.forEach(function (el, i) {
    el.classList.add('aos');
    setTimeout(function () {
      el.classList.add('aos-visible');
    }, baseDelay + i * step);
  });
}

/* Floating music notes drifting upward — used on the song/video page. */
function buildNotes(containerId, count) {
  var field = document.getElementById(containerId);
  if (!field) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var glyphs = ['♪', '♫', '♬', '♩'];

  for (var i = 0; i < count; i++) {
    var note = document.createElement('span');
    note.className = 'note';
    note.textContent = glyphs[i % glyphs.length];
    note.style.left = Math.random() * 100 + 'vw';
    note.style.fontSize = (14 + Math.random() * 14) + 'px';
    if (!reduceMotion) {
      note.style.animationDuration = (9 + Math.random() * 7) + 's';
      note.style.animationDelay = (Math.random() * 10) + 's';
    }
    field.appendChild(note);
  }
}

/* Types out text character-by-character, one matched element after
   another (waits for each to finish before starting the next) —
   used for the letter page. All matched elements are blanked out
   immediately (so the card starts empty), then typed in sequence.
   Correctly handles emoji using Array.from so multi-byte characters
   don't get split mid-type. */
// function typewriterText(selector, speedMs, startDelay) {
//   var els = document.querySelectorAll(selector);
//   speedMs = speedMs || 28;
//   var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

//   // Blank everything immediately so the card starts empty
//   var originals = [];
//   els.forEach(function (el) {
//     originals.push(Array.from(el.textContent));
//     el.textContent = '';
//     el.style.opacity = '1';
//     el.style.transform = 'none';
//   });

//   var i = 0;
// var iv = setInterval(function () {
//   el.textContent += chars[i];   // appends ONE character each tick
//   i++;
//   if (i >= chars.length) {
//     clearInterval(iv);
//     setTimeout(function () { typeOne(index + 1); }, 300);
//   }
// }, speedMs);

//   if (reduceMotion) {
//     els.forEach(function (el, idx) { el.textContent = originals[idx].join(''); });
//     return;
//   }

//   function typeOne(index) {
//     if (index >= els.length) return;
//     var el = els[index];
//     var chars = originals[index];
//     var i = 0;
//     var iv = setInterval(function () {
//       el.textContent += chars[i];
//       i++;
//       if (i >= chars.length) {
//         clearInterval(iv);
//         setTimeout(function () { typeOne(index + 1); }, 300);
//       }
//     }, speedMs);
//   }

//   setTimeout(function () { typeOne(0); }, startDelay || 300);
// }

function typewriterText(selector, speedMs, startDelay) {
    const els = document.querySelectorAll(selector);

    speedMs = speedMs || 25;
    startDelay = startDelay || 300;

    const originals = [];

    els.forEach(el => {
        originals.push(Array.from(el.textContent));
        el.textContent = "";
    });

    function type(index) {
        if (index >= els.length) return;

        let chars = originals[index];
        let el = els[index];
        let i = 0;

        const interval = setInterval(() => {
            if (i < chars.length) {
                el.textContent += chars[i];
                i++;
            } else {
                clearInterval(interval);
                setTimeout(() => type(index + 1), 300);
            }
        }, speedMs);
    }

    setTimeout(() => type(0), startDelay);
}

/* Page transitions: fades the page in on load, and fades it out
   before following any internal link (external / new-tab links are
   left alone). Call once near the end of each page's script. */
function enablePageTransitions() {
  requestAnimationFrame(function () {
    document.body.classList.add('page-ready');
  });

  document.querySelectorAll('a[href]').forEach(function (link) {
    if (link.target === '_blank') return;
    var href = link.getAttribute('href');
    if (!href || href.charAt(0) === '#' || href.indexOf('http') === 0) return;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      document.body.classList.remove('page-ready');
      document.body.classList.add('page-exit');
      setTimeout(function () {
        window.location.href = href;
      }, 400);
    });
  });
}

function buildSky(containerId, starCount, heartCount) {
  var sky = document.getElementById(containerId);
  if (!sky) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (var i = 0; i < starCount; i++) {
    var star = document.createElement('div');
    star.className = 'star';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.left = Math.random() * 100 + 'vw';
    if (!reduceMotion) {
      star.style.animationDelay = (Math.random() * 3.5) + 's';
      star.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    }
    sky.appendChild(star);
  }

  for (var j = 0; j < heartCount; j++) {
    var heart = document.createElement('div');
    heart.className = 'bokeh-heart';
    heart.style.top = Math.random() * 100 + 'vh';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.transform = 'scale(' + (0.6 + Math.random() * 1.1) + ') rotate(45deg)';
    if (!reduceMotion) {
      heart.style.animationDelay = (Math.random() * 6) + 's';
      heart.style.animationDuration = (10 + Math.random() * 8) + 's';
    }
    sky.appendChild(heart);
  }
}

/* Radiating "boom" burst effect — used when the gift is opened.
   Creates expanding peach rings + a soft flash, then runs a callback
   (typically a page redirect) once the animation finishes. */
function triggerBurst(originEl, onDone) {
  var rect = originEl.getBoundingClientRect();
  var cx = rect.left + rect.width / 2;
  var cy = rect.top + rect.height / 2;

  var flash = document.createElement('div');
  flash.style.position = 'fixed';
  flash.style.inset = '0';
  flash.style.background = '#FFF8F0';
  flash.style.opacity = '0';
  flash.style.zIndex = '999';
  flash.style.transition = 'opacity 0.35s ease';
  flash.style.pointerEvents = 'none';
  document.body.appendChild(flash);

  var colors = ['#FF9F80', '#FFD6BA', '#FCEFE4'];
  for (var i = 0; i < 14; i++) {
    var particle = document.createElement('div');
    var size = 8 + Math.random() * 10;
    particle.style.position = 'fixed';
    particle.style.left = cx + 'px';
    particle.style.top = cy + 'px';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.borderRadius = '50%';
    particle.style.background = colors[i % colors.length];
    particle.style.zIndex = '1000';
    particle.style.pointerEvents = 'none';
    particle.style.transition = 'transform 0.7s cubic-bezier(.2,.8,.3,1), opacity 0.7s ease';
    document.body.appendChild(particle);

    var angle = (Math.PI * 2 * i) / 14;
    var distance = 140 + Math.random() * 90;
    var dx = Math.cos(angle) * distance;
    var dy = Math.sin(angle) * distance;

    requestAnimationFrame(function (p, dx, dy) {
      return function () {
        p.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(0.3)';
        p.style.opacity = '0';
      };
    }(particle, dx, dy));
  }

  requestAnimationFrame(function () { flash.style.opacity = '0.9'; });

  setTimeout(function () {
    if (typeof onDone === 'function') onDone();
  }, 650);
}

/* Background music — persists across page navigations via sessionStorage */
function enableBackgroundMusic(src, volume) {
  var STORAGE_KEY = 'bgMusicState';
  volume = volume || 0.4;

  var audio = document.createElement('audio');
  audio.id = 'bgMusic';
  audio.src = src;
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = volume;
  document.body.appendChild(audio);

  var state = {};
  try { state = JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {}; } catch (e) {}
  var shouldPlay = state.playing !== false; // default: playing
  if (state.time) { audio.currentTime = state.time; }

  function tryPlay() {
    var p = audio.play();
    if (p !== undefined) {
      p.catch(function () {
        // Autoplay blocked — resume on first tap/click anywhere
        var resume = function () {
          audio.play();
          btn.textContent = '🔊';
          document.removeEventListener('click', resume);
          document.removeEventListener('touchstart', resume);
        };
        document.addEventListener('click', resume, { once: true });
        document.addEventListener('touchstart', resume, { once: true });
      });
    }
  }
  if (shouldPlay) tryPlay();

  // Small mute/unmute button, bottom-right, on every page
  var btn = document.createElement('button');
  btn.id = 'musicToggle';
  btn.setAttribute('aria-label', 'Toggle background music');
  btn.textContent = shouldPlay ? '🔊' : '🔇';
  Object.assign(btn.style, {
    position: 'fixed', bottom: '20px', right: '20px', zIndex: 999,
    width: '46px', height: '46px', borderRadius: '50%', border: 'none',
    background: 'var(--peach, #FF9F80)', color: '#fff', fontSize: '1.2rem',
    cursor: 'pointer', boxShadow: '0 8px 20px -8px rgba(0,0,0,0.4)'
  });
  btn.addEventListener('click', function () {
    if (audio.paused) { audio.play(); btn.textContent = '🔊'; }
    else { audio.pause(); btn.textContent = '🔇'; }
  });
  document.body.appendChild(btn);

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        playing: !audio.paused,
        time: audio.currentTime
      }));
    } catch (e) {}
  }
  window.addEventListener('pagehide', saveState);
  window.addEventListener('beforeunload', saveState);
  setInterval(saveState, 1000); // safety net in case unload doesn't fire in time
}