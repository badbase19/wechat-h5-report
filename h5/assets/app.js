/* =========================================================
   H5 渲染与交互
   - 数据来自 assets/content.js（window.REPORT），替换内容只改那里
   - 结构：封面 → 章节 → 图表页（22 张）→ 结语
   - 交互：整页滚动吸附、入场动效、进度条/页码、目录跳转、大图查看
   ========================================================= */
(function () {
  'use strict';

  var data = window.REPORT;
  if (!data) { return; }

  var app = document.getElementById('app');
  var progressBar = document.getElementById('progressBar');
  var pageNow = document.getElementById('pageNow');
  var pageTotal = document.getElementById('pageTotal');
  var tocBtn = document.getElementById('tocBtn');
  var toc = document.getElementById('toc');
  var tocClose = document.getElementById('tocClose');
  var tocList = document.getElementById('tocList');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCap = document.getElementById('lightboxCap');
  var lightboxClose = document.getElementById('lightboxClose');

  var IMG_BASE = '../analysis/output_real/';
  var chapterById = {};
  data.chapters.forEach(function (c) { chapterById[c.id] = c; });

  var pageEls = [];
  var chartPageByFig = {};

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) { node.className = cls; }
    if (html !== undefined) { node.innerHTML = html; }
    return node;
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  /* ---------------- 封面 ---------------- */
  function renderCover() {
    var page = el('section', 'page page--cover');
    var sheet = el('div', 'sheet');

    sheet.appendChild(el('div', 'cover-bar'));
    sheet.appendChild(el('div', 'cover-cloud cover-cloud--1'));
    sheet.appendChild(el('div', 'cover-cloud cover-cloud--2'));
    sheet.appendChild(el('div', 'cover-cloud cover-cloud--3'));

    var kicker = el('p', 'cover-kicker reveal'); kicker.style.setProperty('--i', 0);
    kicker.textContent = data.meta.kicker;
    sheet.appendChild(kicker);

    var title = el('h1', 'cover-title reveal reveal--cover'); title.style.setProperty('--i', 1);
    title.innerHTML = '<span>' + data.meta.title[0] + '</span><span class="times"> × </span><span>' + data.meta.title[1] + '</span>';
    sheet.appendChild(title);

    var sub = el('p', 'cover-sub reveal'); sub.style.setProperty('--i', 2);
    sub.textContent = data.meta.subtitle;
    sheet.appendChild(sub);

    var date = el('p', 'cover-date reveal'); date.style.setProperty('--i', 3);
    date.textContent = data.meta.dateRange;
    sheet.appendChild(date);

    var stats = el('div', 'cover-stats reveal reveal--stats'); stats.style.setProperty('--i', 4);
    data.meta.stats.forEach(function (s) {
      var box = el('div', 'cover-stat');
      box.appendChild(el('b', '', s.value));
      box.appendChild(el('span', '', s.label));
      stats.appendChild(box);
    });
    sheet.appendChild(stats);

    var bubbles = el('div', 'cover-bubbles reveal'); bubbles.style.setProperty('--i', 5);
    bubbles.appendChild(el('div', 'bubble bubble--a', '<i></i>'));
    bubbles.appendChild(el('div', 'bubble bubble--b', '<i></i>'));
    sheet.appendChild(bubbles);

    var pets = el('div', 'cover-pets reveal reveal--pets'); pets.style.setProperty('--i', 6);
    pets.appendChild(el('div', 'pet pet--fish', '🐟'));
    pets.appendChild(el('div', 'pet pet--dog', '🐶'));
    sheet.appendChild(pets);

    sheet.appendChild(el('div', 'scroll-hint', '下滑开始'));
    page.appendChild(sheet);
    return page;
  }

  /* ---------------- 章节 ---------------- */
  function renderChapter(c) {
    var page = el('section', 'page page--chapter');
    var sheet = el('div', 'sheet');
    sheet.style.background = c.color;
    sheet.style.color = c.ink;

    var no = el('div', 'chapter-no reveal reveal--number'); no.textContent = c.id;
    no.style.setProperty('--i', 0);
    sheet.appendChild(no);

    var kicker = el('p', 'chapter-kicker reveal'); kicker.style.setProperty('--i', 1);
    kicker.textContent = 'CHAPTER ' + c.id;
    sheet.appendChild(kicker);

    var name = el('h2', 'chapter-name reveal reveal--title'); name.style.setProperty('--i', 2);
    name.textContent = c.name;
    sheet.appendChild(name);

    var desc = el('p', 'chapter-desc reveal reveal--copy'); desc.style.setProperty('--i', 3);
    desc.textContent = c.desc;
    sheet.appendChild(desc);

    page.appendChild(sheet);
    return page;
  }

  /* ---------------- 新增内容页（梦开始的地方） ---------------- */
  function renderStory(item) {
    var page = el('section', 'page page--story');
    var sheet = el('div', 'sheet');

    var title = el('h2', 'story-title reveal reveal--title');
    title.style.setProperty('--i', 0);
    title.textContent = item.title;
    sheet.appendChild(title);

    var figures = el('div', 'story-figures');
    item.images.forEach(function (name, idx) {
      var fig = el('figure', 'story-figure reveal reveal--figure');
      fig.style.setProperty('--i', 1 + idx);
      var img = document.createElement('img');
      img.src = IMG_BASE + name;
      img.alt = item.title + ' 图片 ' + (idx + 1);
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      figures.appendChild(fig);
    });
    sheet.appendChild(figures);

    var cap = el('p', 'story-caption reveal reveal--copy');
    cap.style.setProperty('--i', 1 + item.images.length);
    cap.textContent = item.caption;
    sheet.appendChild(cap);

    page.appendChild(sheet);
    return page;
  }

  /* ---------------- 图表页 ---------------- */
  function renderChart(item) {
    var chapter = chapterById[item.chapter];
    var page = el('section', 'page page--chart');
    var sheet = el('div', 'sheet');
    sheet.style.setProperty('--accent', chapter ? chapter.color : '#25b4aa');

    var meta = el('div', 'chart-meta reveal reveal--chip'); meta.style.setProperty('--i', 0);
    meta.appendChild(el('span', 'chip', (chapter ? chapter.name : '图表')));
    meta.appendChild(el('span', '', '第 ' + pad2(item.fig) + ' 图'));
    var fig = el('span', 'fig', 'fig_' + pad2(item.fig));
    meta.appendChild(fig);
    sheet.appendChild(meta);

    var title = el('h2', 'chart-title reveal reveal--title'); title.style.setProperty('--i', 1);
    title.textContent = item.title;
    sheet.appendChild(title);

    var frame = el('div', 'chart-frame reveal reveal--figure'); frame.style.setProperty('--i', 2);
    var img = document.createElement('img');
    img.src = IMG_BASE + 'fig_' + pad2(item.fig) + '.png';
    img.alt = item.title + '（fig_' + pad2(item.fig) + '）';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('click', function () { openLightbox(img.src, item.title); });
    frame.appendChild(img);
    sheet.appendChild(frame);

    sheet.appendChild(el('p', 'chart-tip', '轻点图片放大查看'));

    var insight = el('p', 'chart-insight reveal reveal--copy'); insight.style.setProperty('--i', 3);
    insight.textContent = item.insight;
    sheet.appendChild(insight);

    if (item.metrics && item.metrics.length) {
      var ul = el('ul', 'chart-metrics reveal reveal--metrics'); ul.style.setProperty('--i', 4);
      item.metrics.forEach(function (m, k) {
        var li = document.createElement('li');
        li.style.setProperty('--k', k);
        li.appendChild(el('b', '', m.value));
        li.appendChild(el('span', '', m.label));
        ul.appendChild(li);
      });
      sheet.appendChild(ul);
    }

    page.appendChild(sheet);
    chartPageByFig[item.fig] = page;
    return page;
  }

  /* ---------------- 结语 ---------------- */
  function renderEnd() {
    var page = el('section', 'page page--end');
    var sheet = el('div', 'sheet');

    var kicker = el('p', 'end-kicker reveal'); kicker.textContent = 'THE END';
    kicker.style.setProperty('--i', 0);
    sheet.appendChild(kicker);

    var title = el('h2', 'end-title reveal', '写在最后');
    title.style.setProperty('--i', 1);
    sheet.appendChild(title);

    var list = el('ol', 'end-list');
    data.conclusions.forEach(function (text, i) {
      var li = el('li', 'reveal reveal--end');
      li.style.setProperty('--i', i + 2);
      var p = document.createElement('p');
      p.style.margin = '0';
      p.textContent = text;
      li.appendChild(p);
      list.appendChild(li);
    });
    sheet.appendChild(list);

    var note = el('p', 'end-note reveal');
    note.style.setProperty('--i', 8);
    note.textContent = data.footNote;
    sheet.appendChild(note);

    page.appendChild(sheet);
    return page;
  }

  /* ---------------- 组装 ---------------- */
  var tocEntries = [{ label: '封面', page: null }];
  pageEls.push(renderCover());

  data.chapters.forEach(function (c) {
    var p = renderChapter(c);
    pageEls.push(p);
    tocEntries.push({ label: 'CHAPTER ' + c.id + ' · ' + c.name, page: p, chapter: c.id });
    if (data.specialPage && data.specialPage.afterChapter === c.id) {
      var sp = renderStory(data.specialPage);
      pageEls.push(sp);
      tocEntries.push({ label: data.specialPage.title, page: sp });
    }
    data.charts.filter(function (x) { return x.chapter === c.id; }).forEach(function (item) {
      var cp = renderChart(item);
      pageEls.push(cp);
      tocEntries.push({ label: 'fig_' + pad2(item.fig) + ' · ' + item.title, page: cp });
    });
  });

  var endPage = renderEnd();
  pageEls.push(endPage);
  tocEntries.push({ label: '写在最后', page: endPage });

  pageEls.forEach(function (p, i) {
    p.dataset.index = String(i);
    app.appendChild(p);
  });

  pageTotal.textContent = String(pageEls.length);

  /* ---------------- 目录 ---------------- */
  tocEntries.forEach(function (entry, i) {
    var li = document.createElement('li');
    li.style.setProperty('--k', i);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = '<span class="no">' + pad2(i) + '</span><span></span>';
    btn.lastChild.textContent = entry.label;
    btn.addEventListener('click', function () {
      closeToc();
      if (entry.page) {
        entry.page.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        app.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    li.appendChild(btn);
    tocList.appendChild(li);
  });

  function openToc() {
    toc.hidden = false;
    toc.classList.add('is-open');
    tocBtn.setAttribute('aria-expanded', 'true');
    app.style.overflow = 'hidden';
  }
  function closeToc() {
    toc.classList.remove('is-open');
    toc.hidden = true;
    tocBtn.setAttribute('aria-expanded', 'false');
    app.style.overflow = '';
  }
  tocBtn.addEventListener('click', openToc);
  tocClose.addEventListener('click', closeToc);
  toc.addEventListener('click', function (e) { if (e.target === toc) { closeToc(); } });

  /* ---------------- 大图 ---------------- */
  var lastFocus = null;
  function openLightbox(src, caption) {
    lastFocus = document.activeElement;
    lightbox.classList.add('is-open');
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCap.textContent = caption;
    lightbox.hidden = false;
    app.style.overflow = 'hidden';
    lightboxClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
    app.style.overflow = '';
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) { closeLightbox(); } });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!lightbox.hidden) { closeLightbox(); return; }
      if (!toc.hidden) { closeToc(); return; }
    }
    if (!lightbox.hidden || !toc.hidden) { return; }
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      scrollToIndex(currentIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      scrollToIndex(currentIndex - 1);
    }
  });

  /* ---------------- 观察器 / 进度 ---------------- */
  var currentIndex = 0;

  function scrollToIndex(i) {
    var target = pageEls[Math.max(0, Math.min(pageEls.length - 1, i))];
    if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        var idx = Number(entry.target.dataset.index || 0);
        currentIndex = idx;
        pageNow.textContent = String(idx + 1);
      } else if (entry.intersectionRatio === 0) {
        entry.target.classList.remove('is-in');
      }
    });
  }, { root: app, threshold: 0.35 });

  pageEls.forEach(function (p) { io.observe(p); });

  function updateProgress() {
    var max = app.scrollHeight - app.clientHeight;
    var ratio = max > 0 ? app.scrollTop / max : 0;
    progressBar.style.width = Math.min(100, Math.max(0, ratio * 100)) + '%';
  }
  app.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* 首屏立即显示（避免等待观察器） */
  if (pageEls[0]) {
    pageEls[0].classList.add('is-in');
  }

  /* 深链：#p=6 打开第 6 页（1 起）；滚动时同步 hash，便于分享定位 */
  var hashMatch = (location.hash || '').match(/^#p=(\d+)$/);
  if (hashMatch) {
    var targetIndex = Math.max(0, Math.min(pageEls.length - 1, Number(hashMatch[1]) - 1));
    setTimeout(function () { scrollToIndex(targetIndex); }, 60);
  }
  window.addEventListener('hashchange', function () {
    var m = (location.hash || '').match(/^#p=(\d+)$/);
    if (m) {
      scrollToIndex(Number(m[1]) - 1);
    }
  });

  var hashTimer = null;
  app.addEventListener('scroll', function () {
    if (hashTimer) { return; }
    hashTimer = setTimeout(function () {
      hashTimer = null;
      var idx = currentIndex + 1;
      if (location.hash !== '#p=' + idx) {
        history.replaceState(null, '', '#p=' + idx);
      }
    }, 260);
  }, { passive: true });


  /* ---------------- 背景音乐 ---------------- */
  var audio = document.getElementById('bgm');
  var musicBtn = document.getElementById('musicBtn');
  var musicIcon = musicBtn ? musicBtn.querySelector('.music-icon') : null;
  var musicText = musicBtn ? musicBtn.querySelector('.music-text') : null;
  var musicHint = musicBtn ? musicBtn.querySelector('.music-hint') : null;
  var hintTimer = null;
  var userPaused = false;
  var resumeOnShow = false;
  var gestureDone = false;

  if (audio) { audio.volume = 0.35; }

  function updateMusicUI() {
    if (!musicBtn || !audio) { return; }
    var playing = !audio.paused;
    var audible = playing && !audio.muted;
    musicBtn.setAttribute('aria-pressed', audible ? 'true' : 'false');
    musicBtn.setAttribute('aria-label', audible ? '暂停音乐' : (playing ? '开启声音' : '播放音乐'));
    musicBtn.setAttribute('title', audible ? '暂停音乐' : (playing ? '开启声音' : '播放音乐'));
    if (musicIcon) { musicIcon.textContent = audible ? '❚❚' : '▶'; }
    if (musicText) { musicText.textContent = audible ? '暂停' : (playing ? '开启声音' : '音乐'); }
    musicBtn.classList.toggle('is-muted', playing && !audible);
  }

  function showHint(text) {
    if (!musicBtn || !musicHint) { return; }
    musicHint.textContent = text || '点此播放';
    musicBtn.classList.add('is-hint');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { musicBtn.classList.remove('is-hint'); }, 3200);
  }

  function cleanupGestures() {
    gestureDone = true;
    ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
      window.removeEventListener(ev, onFirstGesture);
    });
  }

  function onFirstGesture(event) {
    if (gestureDone || !audio) { return; }
    if (musicBtn && event && event.target && (event.target === musicBtn || musicBtn.contains(event.target))) {
      return; // 由按钮 click 处理
    }
    cleanupGestures();
    userPaused = false;
    audio.muted = false;
    if (audio.paused) {
      var p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () { updateMusicUI(); showHint('点此播放'); });
      }
    } else {
      var p2 = audio.play();
      if (p2 && typeof p2.catch === 'function') { p2.catch(function () { updateMusicUI(); }); }
    }
  }

  function startAutoplay() {
    if (!audio) { return; }
    audio.muted = false;
    var p = audio.play();
    var onBlocked = function () {
      audio.muted = true;
      var mutedPlay = audio.play();
      if (mutedPlay && typeof mutedPlay.catch === 'function') {
        mutedPlay.then(function () {
          updateMusicUI();
          showHint('点此开启声音');
        }).catch(function () {
          updateMusicUI();
          showHint('点此播放');
        });
      }
    };
    if (p && typeof p.catch === 'function') { p.catch(onBlocked); }
  }

  if (audio && musicBtn) {
    updateMusicUI();
    audio.addEventListener('play', updateMusicUI);
    audio.addEventListener('pause', updateMusicUI);
    audio.addEventListener('volumechange', updateMusicUI);
    audio.addEventListener('error', function () { updateMusicUI(); showHint('音乐加载失败'); });

    musicBtn.addEventListener('click', function () {
      cleanupGestures();
      if (!audio.paused && audio.muted) {
        audio.muted = false;
        var pu = audio.play();
        if (pu && typeof pu.catch === 'function') { pu.catch(function () { updateMusicUI(); }); }
        return;
      }
      if (!audio.paused) {
        userPaused = true;
        audio.pause();
        return;
      }
      userPaused = false;
      audio.muted = false;
      var pp = audio.play();
      if (pp && typeof pp.catch === 'function') {
        pp.catch(function () { updateMusicUI(); showHint('点此播放'); });
      }
    });

    ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
      window.addEventListener(ev, onFirstGesture, { passive: true });
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (!audio.paused) { resumeOnShow = true; audio.pause(); }
      } else if (resumeOnShow && !userPaused) {
        resumeOnShow = false;
        var pv = audio.play();
        if (pv && typeof pv.catch === 'function') { pv.catch(function () {}); }
      }
    });

    startAutoplay();
  }

})();
