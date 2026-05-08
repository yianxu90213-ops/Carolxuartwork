/* ── 雲朵 ── */
function createClouds() {
  const c = document.getElementById('clouds');
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('div');
    const w = Math.random() * 350 + 200;
    el.className = 'cloud';
    el.style.cssText = `width:${w}px;height:${w*0.48}px;top:${Math.random()*60}%;animation-duration:${130+Math.random()*110}s;animation-delay:-${Math.random()*200}s;opacity:${Math.random()*0.4+0.5}`;
    c.appendChild(el);
  }
}

/* ── 星空 ── */
function createStars() {
  const s = document.getElementById('stars');
  if (s.childElementCount > 0) return;
  for (let i = 0; i < 240; i++) {
    const star = document.createElement('div');
    const size = Math.random() * 2.8 + 0.5;
    const dur  = (Math.random() * 3 + 1).toFixed(2);
    const del  = (Math.random() * 6).toFixed(2);
    star.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      border-radius:50%; background:#fff;
      animation:twinkle ${dur}s ${del}s ease-in-out infinite;
      opacity:${(Math.random()*0.5+0.5).toFixed(2)};
    `;
    s.appendChild(star);
  }
}

/* ── 切換 白天 / 夜晚 ── */
function toggleTheme() {
  const isNight = document.body.classList.toggle('night');
  if (isNight) {
    createStars();
  }
}

/* ── 作品資料夾開關 ── */
function toggleFolder(header) {
  const content = header.nextElementSibling;
  const icon = header.querySelector('i');
  content.classList.toggle('open');
  icon.classList.toggle('fa-folder-plus');
  icon.classList.toggle('fa-folder-minus');
}

/* ── FAQ 問答展開 ── */
function toggleFaq(item) {
  const answer = item.querySelector('.faq-answer');
  const icon = item.querySelector('.faq-icon');
  const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';

  document.querySelectorAll('.faq-item').forEach(function(el) {
    el.querySelector('.faq-answer').style.maxHeight = '0px';
    el.querySelector('.faq-icon').textContent = '+';
  });

  if (!isOpen) {
    answer.style.maxHeight = answer.scrollHeight + 'px';
    icon.textContent = '×';
  }
}

/* ── 迷你幻燈片（卡片） ── */
function miniSlide(btn, dir) {
  // 阻止事件冒泡，避免觸發燈箱
  event.stopPropagation();
  var wrap  = btn.closest('.mini-slideshow');
  var track = wrap.querySelector('.mini-track');
  var imgs  = track.querySelectorAll('img');
  var total = imgs.length;
  var cur   = parseInt(wrap.dataset.cur || '0');
  cur = (cur + dir + total) % total;
  wrap.dataset.cur = cur;
  track.style.transform = 'translateX(-' + (cur * 100) + '%)';
  wrap.querySelector('.mini-counter').textContent = (cur + 1) + ' / ' + total;
}

/* ── 燈箱（支援多圖） ── */
var lbImgs = [];
var lbCur  = 0;

function showLightboxFromCard(overlay) {
  var wrap = overlay.closest('.mini-slideshow');
  var card = wrap.closest('.group');
  var data = card.querySelector('.card-data');
  lbImgs = data.dataset.imgs ? data.dataset.imgs.split('|') : [data.dataset.img];
  lbCur  = parseInt(wrap.dataset.cur || '0');
  _openLightbox(data);
}

function showLightbox(card) {
  var data = card.querySelector('[data-img]') || card.querySelector('.card-data');
  if (!data) return;
  lbImgs = data.dataset.imgs ? data.dataset.imgs.split('|') : [data.dataset.img];
  lbCur  = 0;
  _openLightbox(data);
}

function _openLightbox(data) {
  document.getElementById('lightboxTitle').textContent    = data.dataset.title;
  document.getElementById('lightbox-material').textContent = data.dataset.material;
  document.getElementById('lightbox-category').textContent = data.dataset.category;
  document.getElementById('lightbox-desc').textContent    = data.dataset.desc;
  document.getElementById('lightbox-year-tag').textContent = data.dataset.year + ' 年作品';
  _lbUpdateImg();
  document.getElementById('lightbox').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function _lbUpdateImg() {
  document.getElementById('lightboxImg').src = lbImgs[lbCur];
  var multi = lbImgs.length > 1;
  document.getElementById('lb-prev').style.display    = multi ? 'flex' : 'none';
  document.getElementById('lb-next').style.display    = multi ? 'flex' : 'none';
  document.getElementById('lb-counter').style.display = multi ? 'block' : 'none';
  if (multi) document.getElementById('lb-counter').textContent = (lbCur + 1) + ' / ' + lbImgs.length;
}

function lbSlide(dir) {
  lbCur = (lbCur + dir + lbImgs.length) % lbImgs.length;
  _lbUpdateImg();
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
  document.body.style.overflow = '';
}

/* ── 全螢幕看圖（含幻燈片） ── */
function openFullscreen(src) {
  // 從 lbImgs 陣列開啟，從當前 lbCur 位置開始
  _fsUpdateImg();
  document.getElementById('img-fullscreen').classList.add('active');
}
function _fsUpdateImg() {
  document.getElementById('img-fullscreen-img').src = lbImgs[lbCur];
  var multi = lbImgs.length > 1;
  document.getElementById('fs-prev').style.display = multi ? 'flex' : 'none';
  document.getElementById('fs-next').style.display = multi ? 'flex' : 'none';
  document.getElementById('fs-counter').style.display = multi ? 'block' : 'none';
  if (multi) document.getElementById('fs-counter').textContent = (lbCur + 1) + ' / ' + lbImgs.length;
}
function fsSlide(dir) {
  lbCur = (lbCur + dir + lbImgs.length) % lbImgs.length;
  _fsUpdateImg();
  // 同步燈箱主圖
  document.getElementById('lightboxImg').src = lbImgs[lbCur];
  if (lbImgs.length > 1) document.getElementById('lb-counter').textContent = (lbCur + 1) + ' / ' + lbImgs.length;
}
function closeFullscreen() {
  var fsImg = document.getElementById('img-fullscreen-img');
  fsImg.style.transform = 'scale(1)';
  fsImg.style.transition = '';
  document.getElementById('img-fullscreen').classList.remove('active');
}

/* ── 全螢幕 pinch-to-zoom ── */
(function() {
  var fs       = null;
  var fsImg    = null;
  var startDist = 0;
  var curScale  = 1;
  var baseScale = 1;

  function getDist(touches) {
    var dx = touches[0].clientX - touches[1].clientX;
    var dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx*dx + dy*dy);
  }

  document.addEventListener('touchstart', function(e) {
    fs = document.getElementById('img-fullscreen');
    if (!fs.classList.contains('active')) return;
    if (e.touches.length === 2) {
      e.preventDefault();
      fsImg     = document.getElementById('img-fullscreen-img');
      startDist = getDist(e.touches);
      baseScale = curScale;
    }
  }, {passive: false});

  document.addEventListener('touchmove', function(e) {
    fs = document.getElementById('img-fullscreen');
    if (!fs.classList.contains('active')) return;
    if (e.touches.length === 2 && fsImg) {
      e.preventDefault();
      var dist = getDist(e.touches);
      curScale  = Math.min(Math.max(baseScale * (dist / startDist), 1), 4);
      fsImg.style.transition = 'none';
      fsImg.style.transform  = 'scale(' + curScale + ')';
    }
  }, {passive: false});

  document.addEventListener('touchend', function(e) {
    fs = document.getElementById('img-fullscreen');
    if (!fs.classList.contains('active')) return;
    if (e.touches.length < 2 && fsImg) {
      if (curScale < 1.1) {
        curScale = 1;
        fsImg.style.transition = 'transform 0.3s ease';
        fsImg.style.transform  = 'scale(1)';
      }
    }
  }, {passive: true});
})();

/* ── 防止頁面本身被雙指縮放跑版 ── */
document.addEventListener('touchmove', function(e) {
  if (e.touches.length > 1) {
    var fs = document.getElementById('img-fullscreen');
    if (!fs || !fs.classList.contains('active')) {
      e.preventDefault();
    }
  }
}, {passive: false});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (document.getElementById('img-fullscreen').classList.contains('active')) {
      closeFullscreen();
    } else {
      closeLightbox();
    }
  }
  if (e.key === 'ArrowLeft'  && document.getElementById('img-fullscreen').classList.contains('active')) fsSlide(-1);
  if (e.key === 'ArrowRight' && document.getElementById('img-fullscreen').classList.contains('active')) fsSlide(1);
});

/* ── 打字機 ── */
var isTyping = false;
function startTypewriter() {
  if (isTyping) return;
  isTyping = true;
  var el = document.getElementById('typewriterText');
  var hint = document.getElementById('typeHint');
  if (hint) hint.style.display = 'none';
  var text = '許益安，2001年2月13日，出生於臺東 。創作歷程橫跨工藝、當代藝術與新媒體藝術，展現出對於媒材語言與情感表達的持續深耕與探索。\n\n前期以工藝產品設計為學習基礎，主修陶藝與複合媒材，藉由不同媒材之間的對話與交融，探索作品的鋪陳脈絡，並將個人的情感感知轉化為具體的創作語彙，形塑出細膩且富有層次的表達方式。\n\n中期銜接大學階段，其創作開始擴展至場域性的視覺呈現，深入探討當代藝術及媒材與觀眾之間的情感交流與互動關係，著重於作品如何在空間中引發觀者的情感投射與共鳴。\n\n後期轉向新媒體藝術領域，以聲音、錄像、行為藝術等多元形式進行創作，重新審視並深化人與人之間的情感連結，探索創作媒材在當代語境中所承載的情感意涵與表達可能性。';
  el.innerHTML = '';
  var i = 0;
  function type() {
    if (i < text.length) {
      if (text[i] === '\n' && text[i+1] === '\n') { el.innerHTML += '<br><br>'; i += 2; }
      else { el.innerHTML += text[i]; i++; }
      setTimeout(type, 28);
    } else {
      isTyping = false;
    }
  }
  type();
}

/* ── 幻燈片 ── */
var slideIndex = 0;
var slideTotal = 0;
var slideTimer = null;

function initSlideshow() {
  var slides = document.querySelectorAll('.slideshow-slide');
  slideTotal = slides.length;
  var dotsContainer = document.getElementById('slideshowDots');
  for (var i = 0; i < slideTotal; i++) {
    var dot = document.createElement('button');
    dot.className = 'slideshow-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', '第' + (i+1) + '張');
    (function(idx) {
      dot.onclick = function() { goToSlide(idx); };
    })(i);
    dotsContainer.appendChild(dot);
  }
  updateSlide();
  autoPlay();

  var el = document.getElementById('aboutSlideshow');
  var startX = 0;
  el.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; }, {passive:true});
  el.addEventListener('touchend', function(e) {
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) slideMove(dx < 0 ? 1 : -1);
  }, {passive:true});
}

function goToSlide(idx) {
  slideIndex = (idx + slideTotal) % slideTotal;
  updateSlide();
  resetAutoPlay();
}

function slideMove(dir) {
  goToSlide(slideIndex + dir);
}

function updateSlide() {
  document.getElementById('slideshowTrack').style.transform = 'translateX(-' + (slideIndex * 100) + '%)';
  document.getElementById('slideshowCounter').textContent = (slideIndex + 1) + ' / ' + slideTotal;
  document.querySelectorAll('.slideshow-dot').forEach(function(d, i) {
    d.classList.toggle('active', i === slideIndex);
  });
}

function autoPlay() {
  slideTimer = setInterval(function() { slideMove(1); }, 4000);
}

function resetAutoPlay() {
  clearInterval(slideTimer);
  autoPlay();
}

/* ── 初始化 ── */
window.onload = function() {
  createClouds();
  initSlideshow();
};
