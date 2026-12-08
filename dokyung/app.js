/* =============================================================
   도경이 놀이 학습지 · 앱 로직
   - 진도 저장(localStorage) · 쓰기 패드 · 퀴즈 · 미로 · 1~10권
   ============================================================= */
'use strict';
(function(){

/* 오류 수집(검증용) + 안전한 화면 유지 */
window.__dokErrors = [];
window.addEventListener('error', function(e){
  try{ window.__dokErrors.push(String((e && e.message) || 'error')); }catch(err){}
});
window.addEventListener('unhandledrejection', function(e){
  try{ window.__dokErrors.push('rejection: ' + String(e && e.reason)); }catch(err){}
});

/* ══════════ 도우미 ══════════ */
const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const fmt = n => Number(n).toLocaleString('ko-KR');

const store = {
  get(k){ try{ return window.localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ window.localStorage.setItem(k,v); }catch(e){} },
  del(k){ try{ window.localStorage.removeItem(k); }catch(e){} }
};

/* ══════════ 진도 항목 ══════════ */
const ITEMS = [];
const ITEM_KEY = new Map();
function reg(area, id, label, emoji){
  const k = area + ':' + id;
  if(ITEM_KEY.has(k)) return;
  const it = { area: area, id: id, label: label || id, emoji: emoji || '⭐', key: keyFor(area, id) };
  ITEMS.push(it);
  ITEM_KEY.set(k, it);
}
function keyFor(area, id){ return 'dok.' + area + '.' + id; }
function isDone(area, id){ return store.get(keyFor(area, id)) === '1'; }

function todayKey(d){
  const x = d || new Date();
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const day = String(x.getDate()).padStart(2, '0');
  return x.getFullYear() + '-' + m + '-' + day;
}
function logToday(){
  const k = 'dok.day.' + todayKey();
  store.set(k, String((parseInt(store.get(k) || '0', 10) || 0) + 1));
  let days = [];
  try{ days = JSON.parse(store.get('dok.days') || '[]'); }catch(e){ days = []; }
  if(!Array.isArray(days)) days = [];
  const t = todayKey();
  if(days.indexOf(t) < 0){ days.push(t); if(days.length > 400) days = days.slice(-400); store.set('dok.days', JSON.stringify(days)); }
}
function streakCount(){
  let days = [];
  try{ days = JSON.parse(store.get('dok.days') || '[]'); }catch(e){ days = []; }
  const set = new Set(days);
  const d = new Date();
  if(!set.has(todayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while(set.has(todayKey(d))){ n++; d.setDate(d.getDate() - 1); }
  return n;
}
function markDone(area, id){
  if(isDone(area, id)) return false;
  store.set(keyFor(area, id), '1');
  logToday();
  return true;
}
function doneCount(areas){
  let n = 0;
  ITEMS.forEach(function(it){
    if((!areas || areas.indexOf(it.area) >= 0) && store.get(it.key) === '1') n++;
  });
  return n;
}
function totalCount(areas){
  return ITEMS.filter(function(it){ return !areas || areas.indexOf(it.area) >= 0; }).length;
}

/* ══════════ 소리 ══════════ */
let soundOn = store.get('dok.sound') !== 'off';
let AC = null;
function audio(){
  if(!soundOn) return null;
  if(AC){ if(AC.state === 'suspended'){ try{ AC.resume(); }catch(e){} } return AC; }
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if(!Ctor) return null;
  try{ AC = new Ctor(); }catch(e){ AC = null; }
  return AC;
}
function blip(freq, start, dur, type, vol){
  const ac = audio(); if(!ac) return;
  try{
    const t0 = ac.currentTime + (start || 0);
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }catch(e){}
}
function sfxTick(){ blip(660, 0, 0.08, 'sine', 0.06); }
function sfxGood(){ blip(784, 0, 0.16, 'sine', 0.10); blip(1046, 0.11, 0.22, 'sine', 0.10); }
function sfxOops(){ blip(220, 0, 0.16, 'triangle', 0.07); }
function sfxStamp(){ blip(180, 0, 0.14, 'square', 0.06); blip(120, 0.08, 0.18, 'sine', 0.11); }
function sfxWin(){ blip(659, 0, 0.14, 'sine', 0.10); blip(784, 0.13, 0.14, 'sine', 0.10); blip(1046, 0.26, 0.3, 'sine', 0.11); }

/* ══════════ 효과 ══════════ */
let toastTimer = null;
function toast(msg){
  const el = document.getElementById('toast');
  if(!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove('show'); }, 1900);
}
const FLY = ['⭐', '✨', '🎉', '🌟', '🦕', '🚀', '🦖'];
function burst(host, list, spread){
  if(!host) return;
  const base = spread || 60;
  const r = host.getBoundingClientRect();
  if(!r.width) return;
  const layer = document.createElement('div');
  layer.className = 'burst';
  layer.style.left = (r.left + r.width / 2) + 'px';
  layer.style.top = (r.top + r.height / 2) + 'px';
  const pool = list || FLY;
  for(let i = 0; i < 12; i++){
    const s = document.createElement('span');
    s.textContent = pool[i % pool.length];
    const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.5;
    const dist = base + Math.random() * 95;
    s.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
    s.style.setProperty('--dy', (Math.sin(ang) * dist - 26).toFixed(1) + 'px');
    s.style.setProperty('--rot', (Math.random() * 140 - 70).toFixed(0) + 'deg');
    s.style.animationDelay = (i * 12) + 'ms';
    layer.appendChild(s);
  }
  document.body.appendChild(layer);
  setTimeout(function(){ if(layer.parentNode) layer.parentNode.removeChild(layer); }, 1250);
}
function stampPlay(wrap){
  if(!wrap) return;
  wrap.classList.remove('go');
  void wrap.offsetWidth;
  wrap.classList.add('go');
  setTimeout(function(){ wrap.classList.remove('go'); }, 1750);
}
function seededShuffle(arr, seed){
  const a = arr.slice();
  let s = (seed || 1) * 9301 + 49297;
  for(let i = a.length - 1; i > 0; i--){
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function hashStr(str){
  let h = 7;
  for(let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 99991;
  return h;
}

/* ══════════ 그리기 패드 ══════════ */
function createPad(canvas){
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  let bucket = [];
  let cur = null;
  let color = '#3b2f22';
  let width = 6;

  function resize(){
    const r = canvas.getBoundingClientRect();
    if(r.width < 6 || r.height < 6) return;
    W = r.width; H = r.height;
    dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 3));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    width = Math.max(5, Math.min(9.5, W * 0.017));
    paint();
  }
  function strokePath(s){
    const pts = s.pts;
    if(!pts || !pts.length) return;
    if(pts.length === 1){
      ctx.beginPath();
      ctx.arc(pts[0].x * W, pts[0].y * H, s.w / 2, 0, Math.PI * 2);
      ctx.fillStyle = s.color; ctx.fill();
      return;
    }
    ctx.beginPath();
    ctx.moveTo(pts[0].x * W, pts[0].y * H);
    if(pts.length === 2){
      ctx.lineTo(pts[1].x * W, pts[1].y * H);
    }else{
      for(let i = 1; i < pts.length - 1; i++){
        const mx = (pts[i].x + pts[i + 1].x) / 2 * W;
        const my = (pts[i].y + pts[i + 1].y) / 2 * H;
        ctx.quadraticCurveTo(pts[i].x * W, pts[i].y * H, mx, my);
      }
      const l = pts[pts.length - 1];
      ctx.lineTo(l.x * W, l.y * H);
    }
    ctx.lineWidth = s.w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = s.color;
    ctx.stroke();
  }
  function paint(){
    if(!W || !H) return;
    ctx.clearRect(0, 0, W, H);
    for(let i = 0; i < bucket.length; i++) strokePath(bucket[i]);
  }
  function pos(e){
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  }
  canvas.addEventListener('pointerdown', function(e){
    e.preventDefault();
    audio();
    if(canvas.setPointerCapture){ try{ canvas.setPointerCapture(e.pointerId); }catch(err){} }
    cur = { color: color, w: width, pts: [pos(e)] };
    bucket.push(cur);
    if(!W || !H) resize();
    const p = cur.pts[0];
    ctx.beginPath();
    ctx.arc(p.x * W, p.y * H, width / 2, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
  });
  canvas.addEventListener('pointermove', function(e){
    if(!cur) return;
    e.preventDefault();
    let list = null;
    if(e.getCoalescedEvents){ try{ list = e.getCoalescedEvents(); }catch(err){} }
    if(!list || !list.length) list = [e];
    for(let i = 0; i < list.length; i++){
      const p = pos(list[i]);
      const last = cur.pts[cur.pts.length - 1];
      if(Math.abs(p.x - last.x) * W < 0.5 && Math.abs(p.y - last.y) * H < 0.5) continue;
      cur.pts.push(p);
      ctx.beginPath();
      ctx.moveTo(last.x * W, last.y * H);
      ctx.lineTo(p.x * W, p.y * H);
      ctx.lineWidth = cur.w;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = cur.color;
      ctx.stroke();
    }
  });
  function end(){ cur = null; }
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('pointerleave', function(e){ if(cur && e.pointerType !== 'touch') end(); });

  return {
    resize: resize,
    useBucket: function(b){ bucket = b || []; cur = null; paint(); },
    setColor: function(c){ color = c; },
    undo: function(){ if(bucket.length){ bucket.pop(); paint(); } },
    clear: function(){ bucket.length = 0; cur = null; paint(); },
    count: function(){ return bucket.length; }
  };
}

/* ══════════ 따라쓰기 글자 크기 측정 ══════════ */
let measureSvg = null;
let inkCache = {};
const GUIDE_FAMILY = "'Gaegu','Jua',sans-serif";
function measureSvgEl(){
  if(measureSvg && measureSvg.parentNode) return measureSvg;
  measureSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  measureSvg.setAttribute('viewBox', '0 0 400 300');
  measureSvg.style.cssText = 'position:fixed;left:-9999px;top:0;width:400px;height:300px;visibility:hidden;pointer-events:none;overflow:visible';
  document.body.appendChild(measureSvg);
  return measureSvg;
}
function inkOf(str){
  if(inkCache[str]) return inkCache[str];
  const svg = measureSvgEl();
  const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  t.setAttribute('font-size', '100');
  t.setAttribute('font-family', GUIDE_FAMILY);
  t.setAttribute('font-weight', '700');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.setAttribute('x', '0');
  t.setAttribute('y', '0');
  t.textContent = str;
  svg.appendChild(t);
  let bb = null;
  try{ bb = t.getBBox(); }catch(e){ bb = null; }
  svg.removeChild(t);
  let res;
  if(bb && bb.width > 0 && bb.height > 0) res = { w: bb.width, h: bb.height, cy: bb.y + bb.height / 2 };
  else res = { w: Math.max(40, str.length * 92), h: 100, cy: 0 };
  inkCache[str] = res;
  return res;
}
function inkFit(str, maxW, maxH){
  const m = inkOf(str);
  let k = Math.min(maxW / m.w, maxH / m.h);
  if(!isFinite(k) || k <= 0) k = 1;
  return { fs: 100 * k, cy: m.cy * k, h: m.h * k, w: m.w * k };
}
function wordGuide(word, emoji){
  const fit = inkFit(word, 340, 150);
  const y = (152 - fit.cy).toFixed(1);
  const fsv = fit.fs.toFixed(1);
  return '' +
    '<line x1="20" y1="62" x2="380" y2="62" class="gl"/>' +
    '<line x1="20" y1="152" x2="380" y2="152" class="gl dash"/>' +
    '<line x1="20" y1="242" x2="380" y2="242" class="gl"/>' +
    '<text x="200" y="' + y + '" class="gt faint" font-size="' + fsv + '">' + esc(word) + '</text>' +
    '<text x="200" y="' + y + '" class="gt dash" font-size="' + fsv + '">' + esc(word) + '</text>' +
    '<text x="200" y="276" class="gword">' + emoji + ' ' + esc(word) + '</text>';
}
function abcGuide(item){
  const big = inkFit(item.L, 200, 168);
  const by = (154 - big.cy).toFixed(1);
  const small = inkFit(item.L.toLowerCase(), 112, 94);
  const sy = (242 - (small.cy + small.h / 2)).toFixed(1);
  return '' +
    '<line x1="20" y1="72" x2="380" y2="72" class="gl"/>' +
    '<line x1="20" y1="158" x2="380" y2="158" class="gl dash"/>' +
    '<line x1="20" y1="244" x2="380" y2="244" class="gl"/>' +
    '<text x="146" y="' + by + '" class="gt faint" font-size="' + big.fs.toFixed(1) + '">' + item.L + '</text>' +
    '<text x="146" y="' + by + '" class="gt dash" font-size="' + big.fs.toFixed(1) + '">' + item.L + '</text>' +
    '<text x="320" y="' + sy + '" class="gt solid" font-size="' + small.fs.toFixed(1) + '">' + item.L.toLowerCase() + '</text>' +
    '<text x="200" y="276" class="gword">' + item.e + ' ' + esc(item.w) + '</text>';
}

/* ══════════ 퀴즈 카드 렌더 ══════════ */
function clockSVG(h, m){
  const cx = 100, cy = 100, R = 92;
  let ticks = '', nums = '';
  for(let i = 0; i < 12; i++){
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + Math.cos(a) * (R - 2), y1 = cy + Math.sin(a) * (R - 2);
    const x2 = cx + Math.cos(a) * (R - 11), y2 = cy + Math.sin(a) * (R - 11);
    ticks += '<line class="tick" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
    const nx = cx + Math.cos(a) * (R - 29), ny = cy + Math.sin(a) * (R - 29);
    nums += '<text class="num" x="' + nx.toFixed(1) + '" y="' + ny.toFixed(1) + '">' + (i === 0 ? 12 : i) + '</text>';
  }
  const ha = ((h % 12) + m / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = (m / 60) * Math.PI * 2 - Math.PI / 2;
  const hx = cx + Math.cos(ha) * 47, hy = cy + Math.sin(ha) * 47;
  const mx = cx + Math.cos(ma) * 69, my = cy + Math.sin(ma) * 69;
  return '<svg class="clockface" viewBox="0 0 200 200" aria-hidden="true">' +
    '<circle class="face" cx="100" cy="100" r="' + R + '"/>' + ticks + nums +
    '<line class="hdl hour" x1="100" y1="100" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '"/>' +
    '<line class="hdl min" x1="100" y1="100" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '"/>' +
    '<circle class="pin" cx="100" cy="100" r="6"/></svg>';
}
function moneyHTML(items){
  const coins = [10, 50, 100, 500];
  let out = '';
  items.forEach(function(pair){
    const v = pair[0], n = pair[1];
    for(let i = 0; i < n; i++){
      if(coins.indexOf(v) >= 0) out += '<span class="coin c' + v + '">' + v + '원</span>';
      else out += '<span class="bill b' + v + '">' + fmt(v) + '원</span>';
    }
  });
  return '<div class="moneyrow">' + out + '</div>';
}
function visualHTML(v){
  if(!v) return '';
  switch(v.t){
    case 'text':
      return '<div class="q-visual big"><span class="bigtext">' + esc(v.text) + '</span></div>';
    case 'count':
      return '<div class="q-visual count"><span class="grp">' + v.e.repeat(v.n) + '</span></div>';
    case 'add':
      return '<div class="q-visual count"><span class="grp">' + v.e.repeat(v.a) + '</span>' +
        '<span class="op">+</span><span class="grp">' + v.e.repeat(v.b) + '</span></div>' +
        '<div class="q-formula">' + v.a + ' + ' + v.b + ' = ?</div>';
    case 'sub':
      return '<div class="q-visual count"><span class="grp">' + v.e.repeat(Math.max(0, v.a - v.b)) + '</span>' +
        '<span class="grp gone">' + v.e.repeat(v.b) + '</span></div>' +
        '<div class="q-formula">' + v.a + ' − ' + v.b + ' = ?</div>';
    case 'seq':
      return '<div class="q-visual seq">' + v.items.map(function(x){
        return x === '?' ? '<span class="sq q">?</span>' : '<span class="sq">' + esc(x) + '</span>';
      }).join('') + '</div>';
    case 'cmp':
      return '<div class="q-visual cmp"><span class="cq">' + esc(v.a) + '</span><span class="qm">?</span><span class="cq">' + esc(v.b) + '</span></div>';
    case 'money':
      return moneyHTML(v.items);
    case 'clock':
      return '<div class="q-clock">' + clockSVG(v.h, v.m) + '</div>';
    default:
      return '';
  }
}
function cardHTML(area, q, idx, set){
  const done = isDone(area, q.id);
  const ansIdx = q.options.indexOf(q.answer);
  const txt = q.cols === 1 || q.options.some(function(o){ return String(o).length > 6; });
  let optsCls = 'q-opts';
  if(q.cols === 1) optsCls += ' stack';
  else if(q.options.length === 2) optsCls += ' two';
  else if(q.options.length === 4) optsCls += ' four';
  if(set && set.type === 'ox') optsCls += ' two';
  const opts = q.options.map(function(o, i){
    let cls = 'opt';
    if(txt) cls += ' txt';
    if(set && set.type === 'ox') cls += ' ox';
    if(/^[0-9]+$/.test(String(o))) cls += ' num';
    return '<button class="' + cls + '" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + esc(o) + '</button>';
  }).join('');
  return '<article class="q' + (done ? ' solved' : '') + '" data-item="' + area + ':' + q.id + '"' +
    ' data-area="' + area + '" data-id="' + q.id + '" data-ans="' + ansIdx + '">' +
    '<div class="q-head"><span class="q-no">' + (idx + 1) + '</span><span class="q-kind">' + esc(q.kind || '') + '</span>' +
    (done ? '<span class="q-check">✓</span>' : '') + '</div>' +
    visualHTML(q.v) +
    '<p class="q-ask">' + esc(q.ask) + '</p>' +
    '<div class="' + optsCls + '">' + opts + '</div></article>';
}
function orderHTML(area, q, idx){
  const done = isDone(area, q.id);
  const shuffled = seededShuffle(q.tokens.map(function(t, i){ return { t: t, i: i }; }), hashStr(area + q.id));
  const slots = q.tokens.map(function(t, i){
    const filled = done ? t : '';
    return '<span class="slot' + (done ? ' filled' : '') + '" data-slot="' + i + '">' + esc(filled) + '</span>';
  }).join('');
  const tokens = shuffled.map(function(o){
    return '<button class="otoken' + (done ? ' used' : '') + '" data-idx="' + o.i + '">' + esc(o.t) + '</button>';
  }).join('');
  return '<article class="ordercard' + (done ? ' solved' : '') + '" data-item="' + area + ':' + q.id + '"' +
    ' data-area="' + area + '" data-id="' + q.id + '" data-step="' + (done ? q.tokens.length : 0) + '"' +
    ' data-len="' + q.tokens.length + '">' +
    '<div class="q-head"><span class="q-no">' + (idx + 1) + '</span><span class="q-kind">' + esc(q.kind || '') + '</span>' +
    (done ? '<span class="q-check">✓</span>' : '') + '</div>' +
    '<p class="q-ask">' + esc(q.prompt) + '</p>' +
    '<div class="slots">' + slots + '</div>' +
    '<div class="otokens">' + tokens + '</div></article>';
}
function quizSectionHTML(set){
  const cards = set.items.map(function(q, i){
    return set.type === 'order' ? orderHTML(set.area, q, i) : cardHTML(set.area, q, i, set);
  }).join('');
  return '<section class="qset">' +
    '<h3 class="secttl">' + esc(set.title) + '</h3>' +
    (set.hand ? '<p class="sectlead">' + esc(set.hand) + '</p>' : '') +
    '<div class="qgrid">' + cards + '</div></section>';
}
function registerSet(set){
  set.items.forEach(function(q){
    if(set.type === 'order') reg(set.area, q.id, q.kind + ' 순서', '🔠');
    else reg(set.area, q.id, q.ask || q.kind, '⭐');
  });
}
function setFor(area){
  return QUIZ_SETS.filter(function(s){ return s.area === area; });
}

/* ══════════ 퀴즈 · 순서 풀이 동작 ══════════ */
function solveCard(card, btn, area){
  card.classList.add('solved');
  if(btn) btn.classList.add('correct');
  const box = card.querySelector('.q-opts');
  if(box) $$('.opt', box).forEach(function(b){ b.disabled = true; });
  const head = card.querySelector('.q-head');
  if(head && !head.querySelector('.q-check')){
    const s = document.createElement('span');
    s.className = 'q-check';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = '✓';
    head.appendChild(s);
  }
  const id = card.getAttribute('data-id');
  sfxGood();
  burst(card, ['⭐', '✨', '🎉', '🦖', '🌟']);
  if(markDone(area, id)){
    refresh();
    toast('⭐ 별 하나 더!');
  }
}
function finishOrder(card){
  const area = card.getAttribute('data-area');
  const id = card.getAttribute('data-id');
  card.classList.add('solved');
  const head = card.querySelector('.q-head');
  if(head && !head.querySelector('.q-check')){
    const s = document.createElement('span');
    s.className = 'q-check';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = '✓';
    head.appendChild(s);
  }
  sfxWin();
  burst(card, ['⭐', '🎉', '✨', '🔠']);
  if(markDone(area, id)){
    refresh();
    toast('⭐ 순서 완성! 별 하나 더!');
  }
}
function handleOpt(btn){
  const card = btn.closest('.q');
  if(!card || card.classList.contains('solved') || btn.disabled) return;
  const area = card.getAttribute('data-area');
  audio();
  if(btn.getAttribute('data-i') === card.getAttribute('data-ans')){
    solveCard(card, btn, area);
  }else{
    btn.classList.add('wrong');
    sfxOops();
    setTimeout(function(){ btn.classList.remove('wrong'); }, 380);
  }
}
function handleToken(tok){
  const card = tok.closest('.ordercard');
  if(!card || card.classList.contains('solved')) return;
  const step = parseInt(card.getAttribute('data-step'), 10) || 0;
  const slots = $$('.slot', card);
  const slot = slots[step];
  if(!slot) return;
  audio();
  const idx = parseInt(tok.getAttribute('data-idx'), 10);
  if(idx === step){
    slot.textContent = tok.textContent;
    slot.classList.add('filled');
    tok.classList.add('used');
    card.setAttribute('data-step', String(step + 1));
    sfxTick();
    if(step + 1 >= slots.length) finishOrder(card);
  }else{
    slot.classList.add('bad');
    sfxOops();
    setTimeout(function(){ slot.classList.remove('bad'); }, 400);
  }
}

/* ══════════ 따라쓰기 영역 ══════════ */
const pads = [];
const writeBuckets = {};
let wCur = null;
let wPad = null;
let abcCur = null;
let abcPad = null;
let abcShown = false;

function swatchesHTML(){
  const COLORS = [
    { c: '#3b2f22', n: '검정' },
    { c: '#2f8f4a', n: '초록' },
    { c: '#2b6fbf', n: '파랑' },
    { c: '#e2574c', n: '빨강' }
  ];
  return COLORS.map(function(o, i){
    return '<button class="swatch" data-c="' + o.c + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '" aria-label="' + o.n + '" style="background:' + o.c + '"></button>';
  }).join('');
}
function paintCurrent(){
  if(!wCur) return;
  const { area, id } = wCur;
  $('#wGuide').innerHTML = wordGuide(wCur.word, wCur.emoji);
  $('#wNowE').textContent = wCur.emoji;
  $('#wNowW').textContent = wCur.word;
  $('#wNowT').textContent = isDone(area, id)
    ? '✅ 완성!'
    : ((wCur.batchim ? '받침 ' + wCur.batchim + ' · ' : '') + (wCur.hint || '점선을 따라 써 봐요'));
  $$('#wGroups .wordchip').forEach(function(c){
    c.setAttribute('aria-pressed', String(c.getAttribute('data-item') === area + ':' + id));
  });
  const bk = area + ':' + id;
  if(!writeBuckets[bk]) writeBuckets[bk] = [];
  if(wPad) wPad.useBucket(writeBuckets[bk]);
}
function selectWord(area, id){
  const g = WRITE_GROUPS.filter(function(x){ return x.area === area; })[0];
  if(!g) return;
  const it = g.items.filter(function(x){ return x.id === id; })[0];
  if(!it) return;
  wCur = { area: area, id: id, word: it.word, emoji: it.emoji, batchim: it.batchim, hint: it.hint };
  paintCurrent();
}

function buildHangeul(){
  const p = $('#panel-hangeul');
  let chipsHTML = '';
  WRITE_GROUPS.forEach(function(g){
    chipsHTML += '<div class="wgroup"><div class="wgroup-head"><h3>' + esc(g.title) + '</h3>' +
      '<span class="wnote">' + esc(g.note) + '</span></div><div class="wordgrid">' +
      g.items.map(function(it){
        reg(g.area, it.id, g.title + ' · ' + it.word, it.emoji);
        return '<button class="wordchip" data-item="' + g.area + ':' + it.id + '"' +
          ' data-area="' + g.area + '" data-id="' + it.id + '" aria-pressed="false">' +
          '<span class="wce">' + it.emoji + '</span><span class="wcw">' + esc(it.word) + '</span>' +
          (it.batchim ? '<span class="wcb">받침 ' + it.batchim + '</span>' : '') +
          '<span class="wctick" aria-hidden="true">✓</span></button>';
      }).join('') + '</div></div>';
  });
  const quiz = setFor('hgq').concat(setFor('hgo'));
  quiz.forEach(registerSet);

  p.innerHTML = panelHead('🖍️ 한글 쓰기', '점선을 따라 쓱싹쓱싹, 다 쓰면 도장!',
    ['hg', 'hg2', 'hg3', 'hg4', 'hgq', 'hgo']) +
    '<div class="split">' +
      '<div class="card padcard">' +
        '<div class="wordnow"><span class="wne" id="wNowE">🦕</span><span class="wnw" id="wNowW">공룡</span><span class="wnhint" id="wNowT"></span></div>' +
        '<div class="paper" id="wPaper">' +
          '<svg class="guide" id="wGuide" viewBox="0 0 400 300" aria-hidden="true"></svg>' +
          '<canvas id="wCanvas" aria-label="따라 쓰기 칸"></canvas>' +
          '<div class="stampwrap" id="wStamp" aria-hidden="true"><div class="stamp"><span>🦖</span><b>참 잘했어요!</b><small>도경이 최고</small></div></div>' +
        '</div>' +
        '<div class="tools"><div class="swatches" id="wSwatches" role="group" aria-label="색 고르기">' + swatchesHTML() + '</div>' +
          '<div class="toolbtns">' +
            '<button class="btn small" id="wUndo">↩︎ 되돌리기</button>' +
            '<button class="btn small" id="wClear">🧽 지우기</button>' +
            '<button class="btn go" id="wStampBtn">✅ 완성 도장</button>' +
          '</div></div>' +
      '</div>' +
      '<aside class="card"><h3 class="cardtitle">따라 쓸 낱말 <small>' + WRITE_GROUPS.map(function(g){ return g.items.length; }).join(' + ') + '</small></h3>' +
        '<div id="wGroups">' + chipsHTML + '</div>' +
        '<p class="hint">S펜이 없어도 손가락으로 OK!</p></aside>' +
    '</div>' +
    '<div id="hgQuiz">' + quiz.map(quizSectionHTML).join('') + '</div>';

  wPad = createPad($('#wCanvas'));
  pads.push(wPad);
  if(window.ResizeObserver){ new ResizeObserver(function(){ wPad.resize(); }).observe($('#wCanvas')); }

  $('#wSwatches').addEventListener('click', function(e){
    const b = e.target.closest('.swatch'); if(!b) return;
    audio();
    $$('.swatch', this).forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
    b.setAttribute('aria-pressed', 'true');
    if(wPad) wPad.setColor(b.getAttribute('data-c'));
  });
  $('#wUndo').addEventListener('click', function(){ audio(); wPad.undo(); });
  $('#wClear').addEventListener('click', function(){ audio(); wPad.clear(); });
  $('#wStampBtn').addEventListener('click', function(){
    audio();
    if(!wCur) return;
    sfxStamp();
    stampPlay($('#wStamp'));
    setTimeout(function(){ burst($('#wStampBtn'), ['⭐', '🦖', '✨', '🎉']); }, 260);
    if(markDone(wCur.area, wCur.id)){
      refresh();
      toast('⭐ ' + wCur.word + ' 완성! 별 하나 더!');
      $('#wNowT').textContent = '✅ 완성!';
    }else{
      toast('또 찍어도 좋아요! 👍');
    }
  });

  selectWord('hg', WRITE_GROUPS[0].items[0].id);
}

/* ══════════ ABC ══════════ */
let matchState = { sel: null, count: 0 };
function matchBoardHTML(){
  const done = isDone('match', 'all');
  const left = seededShuffle(MATCH_PAIRS, 5);
  const right = seededShuffle(MATCH_PAIRS, 11);
  const colL = '<div class="mcol">' + left.map(function(p){
    return '<button class="mcard emo' + (done ? ' matched' : '') + '" data-p="' + p.id + '" data-side="e" aria-label="' + esc(p.ko) + ' 그림"' + (done ? ' disabled' : '') + '>' + p.e + '</button>';
  }).join('') + '</div>';
  const colR = '<div class="mcol">' + right.map(function(p){
    return '<button class="mcard word' + (done ? ' matched' : '') + '" data-p="' + p.id + '" data-side="w"' + (done ? ' disabled' : '') + '>' + p.w + '</button>';
  }).join('') + '</div>';
  return '<div class="matchboard" id="matchBoard">' + colL + colR + '</div>';
}
function bindMatch(){
  const board = $('#matchBoard');
  if(!board) return;
  if(isDone('match', 'all')) matchState.count = MATCH_PAIRS.length;
  board.addEventListener('click', function(e){
    const btn = e.target.closest('.mcard');
    if(!btn || btn.classList.contains('matched') || btn.disabled) return;
    audio();
    const side = btn.getAttribute('data-side');
    const pid = btn.getAttribute('data-p');
    if(!matchState.sel || matchState.sel.side === side){
      $$('.mcard.sel', board).forEach(function(b){ b.classList.remove('sel'); });
      btn.classList.add('sel');
      matchState.sel = { side: side, id: pid, btn: btn };
      return;
    }
    if(matchState.sel.id === pid){
      const a = matchState.sel.btn;
      a.classList.remove('sel'); a.classList.add('matched'); btn.classList.add('matched');
      a.disabled = true; btn.disabled = true;
      matchState.sel = null;
      matchState.count++;
      sfxGood();
      burst(board, ['⭐', '✨', '🍎', '🐱']);
      const pill = $('#matchPill');
      if(pill) pill.textContent = matchState.count + ' / ' + MATCH_PAIRS.length;
      if(matchState.count >= MATCH_PAIRS.length){
        if(markDone('match', 'all')){ refresh(); }
        sfxWin();
        toast('🎉 짝짓기 완성! 별 하나 더!');
      }
    }else{
      const w1 = matchState.sel.btn;
      w1.classList.remove('sel');
      w1.classList.add('bad'); btn.classList.add('bad');
      sfxOops();
      setTimeout(function(){ w1.classList.remove('bad'); btn.classList.remove('bad'); }, 380);
      matchState.sel = null;
    }
  });
}
function paintAbc(){
  if(!abcCur) return;
  $('#abcGuide').innerHTML = abcGuide(abcCur);
  $('#abcNowE').textContent = abcCur.e;
  $('#abcNowW').textContent = abcCur.L + ' · ' + abcCur.w;
  $('#abcNowT').textContent = isDone('abc', abcCur.L) ? '✅ 완성!' : '대문자 · 소문자';
  $$('#abcLetters .abcbtn').forEach(function(b){
    b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === abcCur.L));
  });
  const bk = 'abc:' + abcCur.L;
  if(!writeBuckets[bk]) writeBuckets[bk] = [];
  if(abcPad) abcPad.useBucket(writeBuckets[bk]);
}
function selectAbc(L){
  const it = ABC_LETTERS.filter(function(a){ return a.L === L; })[0];
  if(!it) return;
  abcCur = it;
  paintAbc();
}

function buildAbc(){
  const p = $('#panel-abc');
  ABC_LETTERS.forEach(function(a){ reg('abc', a.L, a.L + ' 쓰기', '🌟'); });
  reg('match', 'all', '그림·낱말 짝짓기', '🍎');
  const sets = setFor('abcq');
  sets.forEach(registerSet);

  p.innerHTML = panelHead('🔤 영어 ABC', '알파벳을 따라 쓰고, 낱말을 찾아요', ['abc', 'match', 'abcq']) +
    '<div class="split">' +
      '<div class="card padcard">' +
        '<div class="wordnow"><span class="wne" id="abcNowE">🍎</span><span class="wnw" id="abcNowW">A · Apple</span><span class="wnhint" id="abcNowT"></span></div>' +
        '<div class="paper" id="abcPaper">' +
          '<svg class="guide" id="abcGuide" viewBox="0 0 400 300" aria-hidden="true"></svg>' +
          '<canvas id="abcCanvas" aria-label="알파벳 따라 쓰기 칸"></canvas>' +
          '<div class="stampwrap" id="abcStamp" aria-hidden="true"><div class="stamp"><span>⭐</span><b>참 잘했어요!</b><small>Good job!</small></div></div>' +
        '</div>' +
        '<div class="tools"><div class="swatches" id="abcSwatches" role="group" aria-label="색 고르기">' + swatchesHTML() + '</div>' +
          '<div class="toolbtns">' +
            '<button class="btn small" id="abcUndo">↩︎ 되돌리기</button>' +
            '<button class="btn small" id="abcClear">🧽 지우기</button>' +
            '<button class="btn go" id="abcStampBtn">✅ 완성 도장</button>' +
          '</div></div>' +
      '</div>' +
      '<aside class="card"><h3 class="cardtitle">알파벳 고르기 <small>A~Z</small></h3>' +
        '<div class="abcgrid" id="abcLetters">' +
          ABC_LETTERS.map(function(a){
            return '<button class="abcbtn" data-item="abc:' + a.L + '" data-l="' + a.L + '" aria-pressed="false" aria-label="' + a.L + ' ' + esc(a.w) + '">' + a.L + '</button>';
          }).join('') +
        '</div><p class="hint">글자를 고르면 따라 쓰는 칸이 바뀌어요.</p></aside>' +
    '</div>' +
    '<div class="card matchcard"><div class="stickerhead"><h3 class="cardtitle">🍎 그림과 낱말을 짝지어요 <small id="matchPill">' +
      (isDone('match', 'all') ? MATCH_PAIRS.length : 0) + ' / ' + MATCH_PAIRS.length + '</small></h3></div>' +
      '<p class="hand hint" style="margin:0 0 10px">그림 하나, 낱말 하나를 차례로 눌러요.</p>' +
      matchBoardHTML() + '</div>' +
    '<div id="abcQuiz">' + sets.map(quizSectionHTML).join('') + '</div>';

  abcPad = createPad($('#abcCanvas'));
  pads.push(abcPad);
  if(window.ResizeObserver){ new ResizeObserver(function(){ abcPad.resize(); }).observe($('#abcCanvas')); }

  $('#abcSwatches').addEventListener('click', function(e){
    const b = e.target.closest('.swatch'); if(!b) return;
    audio();
    $$('.swatch', this).forEach(function(x){ x.setAttribute('aria-pressed', 'false'); });
    b.setAttribute('aria-pressed', 'true');
    if(abcPad) abcPad.setColor(b.getAttribute('data-c'));
  });
  $('#abcUndo').addEventListener('click', function(){ audio(); abcPad.undo(); });
  $('#abcClear').addEventListener('click', function(){ audio(); abcPad.clear(); });
  $('#abcStampBtn').addEventListener('click', function(){
    audio();
    if(!abcCur) return;
    sfxStamp();
    stampPlay($('#abcStamp'));
    setTimeout(function(){ burst($('#abcStampBtn'), ['⭐', '🌟', '🎉', '🍎']); }, 260);
    if(markDone('abc', abcCur.L)){
      refresh();
      toast('⭐ ' + abcCur.L + ' 완성! 별 하나 더!');
      $('#abcNowT').textContent = '✅ 완성!';
    }else{
      toast('또 찍어도 좋아요! 👍');
    }
  });
  bindMatch();
  selectAbc('A');
  abcShown = true;
}

/* ══════════ 미로 ══════════ */
const mazeApi = [];
function buildMazePanel(){
  const grid = $('#mazeGrid');
  if(!grid) return;
  grid.innerHTML = MAZES.map(function(m, i){
    reg('maze', m.id, m.title, '🗺️');
    const done = isDone('maze', m.id);
    return '<article class="card maze' + (done ? ' done' : '') + '" data-item="maze:' + m.id + '" data-id="' + m.id + '"' + (done ? ' data-done="1"' : '') + '>' +
      '<div class="maze-head"><span class="q-no">' + (i + 1) + '</span><h3>' + esc(m.title) + '</h3>' +
      '<span class="maze-badge">' + m.from + ' → ' + m.to + '</span></div>' +
      '<div class="maze-stage"><svg class="mazesvg" viewBox="0 0 600 400" style="background:' + m.bg + '" preserveAspectRatio="none">' +
        '<g class="deco">' + m.deco + '</g>' +
        '<path class="road" d="' + m.d + '"/>' +
        '<path class="roadline" d="' + m.d + '"/>' +
        '<polyline class="trace" points="" style="opacity:0"/>' +
        '<g class="marks"></g>' +
        '<text class="mico" x="' + m.sx + '" y="' + m.sy + '">' + m.from + '</text>' +
        '<text class="mico" x="' + m.ex + '" y="' + m.ey + '">' + m.to + '</text>' +
      '</svg></div>' +
      '<div class="maze-msg">' + esc(m.msg) + '</div></article>';
  }).join('');
  $$('.maze', grid).forEach(function(card){ mazeApi.push(attachMaze(card)); });
}
function attachMaze(card){
  const m = MAZES.filter(function(x){ return x.id === card.getAttribute('data-id'); })[0];
  const svg = card.querySelector('.mazesvg');
  const trace = card.querySelector('.trace');
  const marksG = card.querySelector('.marks');
  const msg = card.querySelector('.maze-msg');
  let done = card.getAttribute('data-done') === '1';
  let points = [];
  let cps = [];
  let next = 0;
  let drawing = false;
  const TOL = 46;

  function buildCps(){
    const path = svg.querySelector('.roadline');
    let len = 0;
    try{ len = path.getTotalLength(); }catch(e){ len = 0; }
    if(!len) return false;
    cps = [];
    const N = 40;
    for(let i = 0; i <= N; i++){
      const pt = path.getPointAtLength(len * i / N);
      cps.push({ x: pt.x, y: pt.y, on: false });
    }
    marksG.innerHTML = '';
    for(let k = 0; k <= 8; k++){
      const idx = Math.round(N * k / 8);
      const p = cps[idx];
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
      c.setAttribute('r', 7); c.setAttribute('class', 'mk');
      marksG.appendChild(c);
    }
    return true;
  }
  function toVB(e){
    const r = svg.getBoundingClientRect();
    if(!r.width) return { x: 0, y: 0 };
    return { x: (e.clientX - r.left) / r.width * 600, y: (e.clientY - r.top) / r.height * 400 };
  }
  function dotOn(idx){
    const circleIdx = Math.round(idx / 40 * 8);
    const circles = marksG.querySelectorAll('.mk');
    for(let k = 0; k < circles.length && k <= circleIdx; k++) circles[k].classList.add('on');
  }
  function finish(){
    if(done) return;
    done = true;
    card.classList.add('done');
    msg.textContent = '🎉 도착! 참 잘했어요';
    msg.classList.add('ok');
    sfxWin();
    burst(card, ['⭐', '🎉', '✨', '🌟']);
    if(markDone('maze', m.id)){
      refresh();
      toast('⭐ 길 찾기 성공! 별 하나 더!');
    }
  }
  function checkPass(p){
    if(next >= cps.length) return;
    let found = -1;
    const upto = Math.min(cps.length, next + 6);
    for(let k = next; k < upto; k++){
      const c = cps[k];
      const dx = p.x - c.x, dy = p.y - c.y;
      if(dx * dx + dy * dy < TOL * TOL) found = k;
    }
    if(found >= 0){
      for(let j = next; j <= found; j++) cps[j].on = true;
      next = found + 1;
      dotOn(found);
    }
    if(next >= cps.length - 1) finish();
  }
  svg.addEventListener('pointerdown', function(e){
    e.preventDefault();
    audio();
    if(!cps.length){ if(!buildCps()) return; }
    if(svg.setPointerCapture){ try{ svg.setPointerCapture(e.pointerId); }catch(err){} }
    drawing = true;
    next = 0;
    points = [];
    if(!done) $$('.mk', marksG).forEach(function(c){ c.classList.remove('on'); });
    const p = toVB(e);
    points.push(p);
    trace.setAttribute('points', p.x.toFixed(1) + ',' + p.y.toFixed(1));
    trace.style.opacity = '1';
    checkPass(p);
  });
  svg.addEventListener('pointermove', function(e){
    if(!drawing) return;
    e.preventDefault();
    let list = null;
    if(e.getCoalescedEvents){ try{ list = e.getCoalescedEvents(); }catch(err){} }
    if(!list || !list.length) list = [e];
    let str = trace.getAttribute('points') || '';
    for(let i = 0; i < list.length; i++){
      const p = toVB(list[i]);
      points.push(p);
      str += (str ? ' ' : '') + p.x.toFixed(1) + ',' + p.y.toFixed(1);
      checkPass(p);
    }
    trace.setAttribute('points', str);
  });
  function stop(){
    if(!drawing) return;
    drawing = false;
    if(!done) trace.style.opacity = '0.55';
  }
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
  svg.addEventListener('pointerleave', function(e){ if(e.pointerType !== 'touch') stop(); });

  if(done){
    msg.textContent = '🎉 도착! 참 잘했어요';
    msg.classList.add('ok');
    trace.style.opacity = '0';
  }
  return {
    ready: function(){
      if(!cps.length) buildCps();
      if(done){
        $$('.mk', marksG).forEach(function(c){ c.classList.add('on'); });
      }
    }
  };
}

/* ══════════ 1~10권 ══════════ */
function buildBooks(){
  const p = $('#panel-books');
  VOLUMES.forEach(function(v){ reg('vol', String(v.n), v.n + '권 완주', '📚'); });
  const cards = VOLUMES.map(function(v){
    const done = isDone('vol', String(v.n));
    return '<article class="volcard' + (done ? ' done' : '') + '" data-item="vol:' + v.n + '" data-vol="' + v.n + '">' +
      '<div class="volhead"><div class="volno">' + v.n + '<small>권</small></div>' +
        '<div><h3>' + esc(v.title) + '</h3><p>' + esc(v.sub) + '</p></div></div>' +
      '<ul class="voldays">' + v.days.map(function(d, i){
        return '<li role="button" tabindex="0" data-vday="' + v.n + ':' + i + '"><b>Day ' + (i + 1) + '</b><span>' + esc(d) + '</span></li>';
      }).join('') + '</ul>' +
      '<div class="volfoot">' +
        '<a class="btn small" href="' + v.pdf + '" target="_blank" rel="noopener">📄 PDF 보기</a>' +
        '<a class="btn small" href="#' + v.areas[0] + '" data-goto="' + v.areas[0] + '">▶ 문제 풀기</a>' +
        '<button class="btn small go" data-voldone="' + v.n + '">' + (done ? '✅ 완주 도장' : '🏅 완주 도장') + '</button>' +
      '</div></article>';
  }).join('');

  p.innerHTML = panelHead('📚 1~10권 워크북', 'PDF로 보고, 같은 내용을 여기서 터치로 풀어요', ['vol']) +
    '<div class="card certcard" id="certCard">' +
      '<h3 class="cardtitle">🏆 100쪽 완주 상장 <small id="certLine">0 / 10권</small></h3>' +
      '<p class="sectlead" id="certMsg">한 권을 끝낼 때마다 완주 도장을 찍어요.</p>' +
      '<div class="certgrid" id="certBars"></div>' +
    '</div>' +
    '<h3 class="secttl">권별로 풀어 봐요</h3>' +
    '<p class="sectlead">Day 줄을 누르면 그날 공부한 표시가 돼요. PDF는 인터넷 없이도 한 번 열면 저장돼요.</p>' +
    '<div class="volgrid">' + cards + '</div>';

  p.addEventListener('keydown', function(e){
    if(e.key !== 'Enter' && e.key !== ' ') return;
    const day = e.target.closest('[data-vday]');
    if(day){ e.preventDefault(); day.click(); }
  });
  p.addEventListener('click', function(e){
    const day = e.target.closest('[data-vday]');
    if(day){
      const parts = day.getAttribute('data-vday').split(':');
      const k = 'dok.vday.' + parts[0] + '.' + parts[1];
      if(store.get(k) === '1') store.del(k); else store.set(k, '1');
      day.classList.toggle('done', store.get(k) === '1');
      audio();
      return;
    }
    const go = e.target.closest('[data-goto]');
    if(go){
      e.preventDefault();
      activate(go.getAttribute('data-goto'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const vd = e.target.closest('[data-voldone]');
    if(vd){
      const n = vd.getAttribute('data-voldone');
      audio();
      if(markDone('vol', n)){
        sfxWin();
        burst(vd, ['🏅', '🎉', '⭐', '📚']);
        refresh();
        toast('🏅 ' + n + '권 완주! 정말 잘했어요');
      }else{
        toast('이미 완주 도장을 찍었어요 👍');
      }
      return;
    }
  });
  // Day 초기 표시
  VOLUMES.forEach(function(v){
    v.days.forEach(function(d, i){
      const li = p.querySelector('[data-vday="' + v.n + ':' + i + '"]');
      if(li) li.classList.toggle('done', store.get('dok.vday.' + v.n + '.' + i) === '1');
    });
  });
}

/* ══════════ 홈 대시보드 ══════════ */
const GROUPS = [
  { name: '한글', emoji: '🖍️', areas: ['hg', 'hg2', 'hg3', 'hg4', 'hgq', 'hgo'], tab: 'hangeul' },
  { name: '수학', emoji: '🔢', areas: ['num', 'num20', 'num2', 'num100', 'money', 'make10', 'skip'], tab: 'number' },
  { name: '시계·생각', emoji: '⏰', areas: ['clock', 'opp', 'pattern', 'measure', 'seq'], tab: 'clock' },
  { name: '자연·탐구', emoji: '🌱', areas: ['season', 'bug', 'weather', 'feel', 'korea', 'world'], tab: 'nature' },
  { name: '영어', emoji: '🔤', areas: ['abc', 'match', 'abcq'], tab: 'abc' },
  { name: '공룡·탐험', emoji: '🦖', areas: ['dino', 'space', 'job', 'music', 'safe', 'g1'], tab: 'explore' },
  { name: '미로', emoji: '🗺️', areas: ['maze'], tab: 'maze' },
  { name: '1~10권', emoji: '📚', areas: ['vol'], tab: 'books' }
];
const AREA_TAB = {};
GROUPS.forEach(function(g){ g.areas.forEach(function(a){ AREA_TAB[a] = g.tab; }); });
const PRIORITY = ['hg', 'hg2', 'hg4', 'hg3', 'hgo', 'hgq',
  'num', 'num20', 'make10', 'num2', 'skip', 'num100', 'money',
  'clock', 'opp', 'pattern', 'measure', 'seq',
  'season', 'bug', 'weather', 'feel', 'korea', 'world',
  'abc', 'match', 'abcq', 'dino', 'space', 'job', 'music', 'safe', 'g1',
  'maze', 'vol'];

function buildHome(){
  const p = $('#panel-home');
  p.innerHTML =
    '<div class="dash-hero">' +
      '<div class="ringwrap">' +
        '<svg viewBox="0 0 120 120" aria-hidden="true">' +
          '<circle class="ringbg" cx="60" cy="60" r="52"/>' +
          '<circle class="ringfg" id="ringFg" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="326.7"/>' +
        '</svg>' +
        '<div class="ringtxt"><b id="dashPct">0%</b><span>완주</span></div>' +
      '</div>' +
      '<div class="dash-copy"><h2>오늘도 탐험 시작!</h2><p id="dashLine">별을 모아 도장판을 채워요</p></div>' +
      '<svg class="hero-dino" viewBox="0 0 72 72" aria-hidden="true">' +
        '<g stroke="#2f6d33" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">' +
          '<path d="M19 24l5-9 6 9z" fill="#9ccc65"/><path d="M31 18l6-10 6 11z" fill="#9ccc65"/><path d="M43 22l8-8 4 10z" fill="#9ccc65"/>' +
          '<path d="M14 43c0-12 10-21 22-21s22 9 22 21-10 18-22 18-22-6-22-18z" fill="#5cb85c"/>' +
          '<path d="M36 43c8 0 15 3 15 9 0 5-7 8-15 8s-15-3-15-8c0-6 7-9 15-9z" fill="#84d184"/>' +
          '<circle cx="27" cy="35" r="3.6" fill="#22331f" stroke="none"/><circle cx="45" cy="35" r="3.6" fill="#22331f" stroke="none"/>' +
          '<circle cx="28.4" cy="33.6" r="1.2" fill="#fff" stroke="none"/><circle cx="46.4" cy="33.6" r="1.2" fill="#fff" stroke="none"/>' +
          '<path d="M30 51c3.2 3 8.8 3 12 0" fill="none"/></g></svg>' +
      '<div class="dash-stats">' +
        '<div class="stat"><em>⭐</em><b id="dashStars">0</b><small>모은 별</small></div>' +
        '<div class="stat"><em>🌞</em><b id="dashToday">0</b><small>오늘 딴 별</small></div>' +
        '<div class="stat"><em>🔥</em><b id="dashStreak">0</b><small>연속 학습</small></div>' +
      '</div>' +
    '</div>' +
    '<button class="nextcard" id="nextCard"><span class="nem">🖍️</span>' +
      '<span class="ntx"><small>이어서 하기</small><b>공룡 쓰기</b></span><span class="ngo">시작</span></button>' +
    '<h3 class="secttl">영역별 진도</h3>' +
    '<div class="dashbars" id="dashBars"></div>' +
    '<h3 class="secttl">1~10권 완주</h3>' +
    '<div class="volstrip" id="volStrip"></div>' +
    '<details class="parentbox"><summary>부모님 코너</summary><div class="pbody">' +
      '<div class="parentrow">' +
        '<button class="btn small" id="pSound">🔊 소리 켜기/끄기</button>' +
        '<button class="btn small" id="pBackup">💾 진도 백업</button>' +
        '<label class="btn small">📂 진도 복원<input type="file" id="pRestore" accept="application/json,.json" hidden></label>' +
        '<button class="btn small" id="pInstall" hidden>📲 홈 화면에 추가</button>' +
      '</div>' +
      '<p class="parentnote">백업 파일은 태블릿을 바꾸거나 앱을 지웠을 때 다시 불러올 수 있어요. 복원하면 지금 진도 위에 덮어써요.</p>' +
      '<div class="parentrow"><button class="btn ghost small" id="pReset">처음부터 다시 하기</button></div>' +
    '</div></details>';
  bindParent(p);
  $('#nextCard').addEventListener('click', function(){
    const it = nextItem();
    if(it) goToItem(it.area, it.id);
    else toast('모든 별을 다 모았어요! 🎉');
  });
}

function shortLabel(it){
  const parts = String(it.label || '').split(' · ');
  return parts[parts.length - 1];
}
function nextTitle(it){
  const t = shortLabel(it);
  if(['hg', 'hg2', 'hg3', 'hg4', 'abc'].indexOf(it.area) >= 0) return t + ' 쓰기';
  return t;
}
function nextItem(){
  for(let i = 0; i < PRIORITY.length; i++){
    const area = PRIORITY[i];
    for(let j = 0; j < ITEMS.length; j++){
      const it = ITEMS[j];
      if(it.area === area && !isDone(it.area, it.id)) return it;
    }
  }
  return null;
}
function goToItem(area, id){
  const tab = AREA_TAB[area] || 'home';
  activate(tab);
  const sel = '[data-item="' + area + ':' + id + '"]';
  setTimeout(function(){
    const el = document.querySelector(sel);
    if(!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    el.classList.add('flash');
    setTimeout(function(){ el.classList.remove('flash'); }, 1600);
    if(area === 'hg' || area === 'hg2' || area === 'hg3' || area === 'hg4') selectWord(area, id);
    if(area === 'abc') selectAbc(id);
  }, 120);
}

function renderBars(){
  const box = $('#dashBars');
  if(!box) return;
  box.innerHTML = GROUPS.map(function(g){
    const tot = totalCount(g.areas), got = doneCount(g.areas);
    const pct = tot ? Math.round(got / tot * 100) : 0;
    return '<button class="arealine" data-goto="' + g.tab + '">' +
      '<span class="alname">' + g.emoji + ' <span>' + g.name + '</span></span>' +
      '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="alnum">' + got + '/' + tot + '</span></button>';
  }).join('');
  $$('.arealine', box).forEach(function(b){
    b.addEventListener('click', function(){ audio(); activate(b.getAttribute('data-goto')); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  });
}
function renderVolStrip(){
  const box = $('#volStrip');
  if(!box) return;
  box.innerHTML = VOLUMES.map(function(v){
    const done = isDone('vol', String(v.n));
    return '<button class="volmini' + (done ? ' done' : '') + '" data-goto="books"><b>' + v.n + '권</b><span>' + (done ? '완주 ✅' : '도전') + '</span></button>';
  }).join('');
  $$('[data-goto]', box).forEach(function(b){
    b.addEventListener('click', function(){ audio(); activate('books'); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  });
}

/* ══════════ 공통 패널 헤드 ══════════ */
function panelHead(title, hand, areas){
  return '<div class="panel-head"><h2>' + title + '</h2><p class="hand">' + esc(hand) + '</p>' +
    '<span class="progresspill" data-pill="' + areas.join(',') + '">0 / 0</span></div>';
}

/* ══════════ 숫자 · 시계 · 자연 · 탐험 패널 ══════════ */
function buildQuizPanel(panelId, title, hand, areas, setAreas){
  const p = $('#' + panelId);
  const sets = [];
  setAreas.forEach(function(a){ setFor(a).forEach(function(s){ sets.push(s); }); });
  sets.forEach(registerSet);
  p.innerHTML = panelHead(title, hand, areas) + sets.map(quizSectionHTML).join('');
}
function buildNumber(){
  buildQuizPanel('panel-number', '🔢 숫자 놀이', '세어 보고, 더하고 빼고, 돈도 세어 봐요',
    ['num', 'num20', 'num2', 'num100', 'money', 'make10', 'skip'],
    ['num', 'num20', 'num2', 'num100', 'money', 'make10', 'skip']);
}
function buildClockPanel(){
  buildQuizPanel('panel-clock', '⏰ 시계 · 생각', '시계를 읽고, 규칙을 찾고, 차례를 맞춰요',
    ['clock', 'opp', 'pattern', 'measure', 'seq'],
    ['clock', 'opp', 'pattern', 'measure', 'seq']);
}
function buildNature(){
  buildQuizPanel('panel-nature', '🌱 자연 · 탐구', '계절, 곤충, 날씨, 내 마음, 우리나라',
    ['season', 'bug', 'weather', 'feel', 'korea', 'world'],
    ['season', 'bug', 'weather', 'feel', 'korea', 'world']);
}
function buildExplore(){
  buildQuizPanel('panel-explore', '🦖 공룡 · 탐험', '공룡, 우주, 직업, 악기, 안전, 1학년 미리보기',
    ['dino', 'space', 'job', 'music', 'safe', 'g1'],
    ['dino', 'space', 'job', 'music', 'safe', 'g1']);
}

/* ══════════ 도장판 ══════════ */
function buildStickerBoard(){
  const grid = $('#stickerGrid');
  if(!grid) return;
  grid.innerHTML = ITEMS.map(function(it){
    return '<div class="st" data-item="' + it.area + ':' + it.id + '" data-k="' + it.key + '" data-e="' + it.emoji + '" title="' + esc(it.label) + '" aria-label="' + esc(it.label) + '"></div>';
  }).join('');
  grid.title = '별을 모으면 여기에 도장이 찍혀요';
}

/* ══════════ 새로고침 ══════════ */
let lastStars = -1;
function refresh(){
  const total = ITEMS.length;
  const done = doneCount();
  const pct = total ? Math.round(done / total * 100) : 0;

  const sn = $('#starNum');
  if(sn) sn.textContent = String(done);
  const chip = $('#starChip');
  if(chip){
    if(lastStars >= 0 && done > lastStars){
      chip.classList.remove('pop');
      void chip.offsetWidth;
      chip.classList.add('pop');
    }
    lastStars = done;
  }
  const ring = $('#ringFg');
  if(ring){
    const C = 2 * Math.PI * 52;
    ring.setAttribute('stroke-dasharray', C.toFixed(1));
    ring.setAttribute('stroke-dashoffset', (C * (1 - pct / 100)).toFixed(1));
  }
  const dp = $('#dashPct'); if(dp) dp.textContent = pct + '%';
  const ds = $('#dashStars'); if(ds) ds.textContent = String(done);
  const dt = $('#dashToday'); if(dt) dt.textContent = String(parseInt(store.get('dok.day.' + todayKey()) || '0', 10) || 0);
  const dk = $('#dashStreak'); if(dk) dk.textContent = String(streakCount());
  const line = $('#dashLine');
  if(line) line.textContent = done === 0 ? '첫 별을 모아 볼까요?' : (done === total ? '모든 별을 다 모았어요! 🎉' : '별 ' + (total - done) + '개가 더 기다려요');

  // 이어서 하기
  const nc = $('#nextCard');
  if(nc){
    const it = nextItem();
    if(it){
      nc.innerHTML = '<span class="nem">' + (AREAS[it.area] ? AREAS[it.area].emoji : '⭐') + '</span>' +
        '<span class="ntx"><small>이어서 하기 · ' + esc((AREAS[it.area] && AREAS[it.area].name) || '') + '</small><b>' + esc(nextTitle(it)) + '</b></span>' +
        '<span class="ngo">시작</span>';
    }else{
      nc.innerHTML = '<span class="nem">🏆</span><span class="ntx"><small>완주</small><b>모든 별을 다 모았어요!</b></span><span class="ngo">축하</span>';
    }
  }

  renderBars();
  renderVolStrip();

  // 영역별 진행 알약
  $$('[data-pill]').forEach(function(el){
    const areas = el.getAttribute('data-pill').split(',').filter(Boolean);
    el.textContent = doneCount(areas) + ' / ' + totalCount(areas);
  });

  // 쓰기 칩 · ABC 칩
  $$('.wordchip[data-item], .abcbtn[data-item]').forEach(function(el){
    const p2 = el.getAttribute('data-item').split(':');
    el.classList.toggle('done', isDone(p2[0], p2[1]));
  });

  // 도장판
  const cells = $$('#stickerGrid .st');
  for(let i = 0; i < cells.length; i++){
    const k = cells[i].getAttribute('data-k');
    const on = store.get(k) === '1';
    cells[i].classList.toggle('on', on);
    cells[i].textContent = on ? cells[i].getAttribute('data-e') : '';
  }
  const stn = $('#stickerNum'); if(stn) stn.textContent = String(done);

  // 권 완주 표시
  $$('.volcard[data-vol]').forEach(function(card){
    const n = card.getAttribute('data-vol');
    const on = isDone('vol', n);
    card.classList.toggle('done', on);
    const btn = card.querySelector('[data-voldone]');
    if(btn) btn.textContent = on ? '✅ 완주 도장' : '🏅 완주 도장';
  });
  const certLine = $('#certLine');
  if(certLine){
    const n = doneCount(['vol']);
    certLine.textContent = n + ' / ' + VOLUMES.length + '권';
    const msg = $('#certMsg');
    if(msg) msg.textContent = n >= VOLUMES.length
      ? '🎉 100쪽 완주! 도경이는 초등학교 1학년 준비를 멋지게 마쳤어요. 상장을 찍어 봐요!'
      : '한 권을 끝낼 때마다 완주 도장을 찍어요. ' + (VOLUMES.length - n) + '권 남았어요!';
    const cb = $('#certBars');
    if(cb){
      cb.innerHTML = VOLUMES.map(function(v){
        const on = isDone('vol', String(v.n));
        return '<span class="certchip' + (on ? ' on' : '') + '"><b>' + v.n + '권</b>' + (on ? '완주' : '도전') + '</span>';
      }).join('');
    }
  }
  if(wCur) paintCurrent();
}

/* ══════════ 탭 ══════════ */
function buildTabs(){
  const nav = $('#tabs');
  nav.innerHTML = TABS.map(function(t, i){
    return '<button class="tab" data-tab="' + t.key + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' + t.emoji + ' ' + t.label + '</button>';
  }).join('');
  nav.addEventListener('click', function(e){
    const b = e.target.closest('.tab');
    if(!b) return;
    audio();
    activate(b.getAttribute('data-tab'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
function activate(name){
  if(!document.getElementById('panel-' + name)) name = 'home';
  $$('.tab').forEach(function(t){ t.setAttribute('aria-selected', String(t.getAttribute('data-tab') === name)); });
  $$('.panel').forEach(function(p){ p.classList.toggle('active', p.id === 'panel-' + name); });
  try{ window.sessionStorage.setItem('dok.tab', name); }catch(e){}
  requestAnimationFrame(function(){
    pads.forEach(function(pad){ pad.resize(); });
    if(name === 'maze') mazeApi.forEach(function(api){ api.ready(); });
    if(name === 'home') refresh();
  });
}

/* ══════════ 소리 버튼 ══════════ */
function initSound(){
  const b = $('#soundBtn');
  if(!b) return;
  function paint(){
    b.textContent = soundOn ? '🔊' : '🔇';
    b.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
  }
  paint();
  b.addEventListener('click', function(){
    soundOn = !soundOn;
    store.set('dok.sound', soundOn ? 'on' : 'off');
    paint();
    if(soundOn){ audio(); sfxGood(); }
  });
}

/* ══════════ 부모님 코너 ══════════ */
let installPrompt = null;
window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault();
  installPrompt = e;
  const btn = $('#pInstall');
  if(btn) btn.hidden = false;
});
function bindParent(p){
  const s = $('#pSound');
  if(s) s.addEventListener('click', function(){ const b = $('#soundBtn'); if(b) b.click(); });
  const bk = $('#pBackup');
  if(bk) bk.addEventListener('click', function(){
    const data = {};
    try{
      for(let i = 0; i < localStorage.length; i++){
        const k = localStorage.key(i);
        if(k && k.indexOf('dok.') === 0) data[k] = localStorage.getItem(k);
      }
    }catch(e){}
    const blob = new Blob([JSON.stringify({ app: 'dokyung-workbook', savedAt: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'dokyung-progress-' + todayKey() + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('💾 진도 백업 파일을 저장했어요');
  });
  const rs = $('#pRestore');
  if(rs) rs.addEventListener('change', function(){
    const f = rs.files && rs.files[0];
    if(!f) return;
    const r = new FileReader();
    r.onload = function(){
      try{
        const obj = JSON.parse(String(r.result));
        const data = obj && obj.data ? obj.data : obj;
        let n = 0;
        Object.keys(data).forEach(function(k){
          if(k.indexOf('dok.') === 0){ store.set(k, String(data[k])); n++; }
        });
        toast('📂 진도 ' + n + '개를 불러왔어요');
        refresh();
      }catch(e){
        toast('복원 파일을 읽지 못했어요');
      }
    };
    r.readAsText(f);
  });
  const ins = $('#pInstall');
  if(ins) ins.addEventListener('click', function(){
    if(!installPrompt){ toast('브라우저 메뉴에서 "홈 화면에 추가"를 눌러 주세요'); return; }
    installPrompt.prompt();
    installPrompt = null;
    ins.hidden = true;
  });
  const rst = $('#pReset');
  if(rst){
    let armed = false;
    rst.addEventListener('click', function(){
      audio();
      if(armed){
        ITEMS.forEach(function(it){ store.del(it.key); });
        try{
          for(let i = localStorage.length - 1; i >= 0; i--){
            const k = localStorage.key(i);
            if(k && (k.indexOf('dok.day.') === 0 || k.indexOf('dok.vday.') === 0)) localStorage.removeItem(k);
          }
          localStorage.removeItem('dok.days');
        }catch(e){}
        window.location.reload();
        return;
      }
      armed = true;
      rst.classList.add('warn');
      rst.textContent = '⚠️ 한 번 더 누르면 지워져요';
      setTimeout(function(){ armed = false; rst.classList.remove('warn'); rst.textContent = '처음부터 다시 하기'; }, 3500);
    });
  }
}

/* ══════════ 서비스워커 ══════════ */
function registerSW(){
  if(!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('./sw.js').then(function(reg){
      reg.addEventListener('updatefound', function(){
        const nw = reg.installing;
        if(!nw) return;
        nw.addEventListener('statechange', function(){
          if(nw.state === 'installed' && navigator.serviceWorker.controller){
            toast('새 버전이 준비됐어요. 앱을 다시 열면 바뀌어요');
          }
        });
      });
    }).catch(function(){});
  });
}

/* ══════════ 시작 ══════════ */
function init(){
  buildTabs();
  buildHome();
  buildHangeul();
  buildNumber();
  buildClockPanel();
  buildNature();
  buildAbc();
  buildExplore();
  buildBooks();

  // 도장판 (건물 맨 아래)
  const mazePanel = $('#panel-maze');
  mazePanel.innerHTML = panelHead('🗺️ 미로 · 도장판', '길을 따라가면 별을 받아요', ['maze']) +
    '<div class="mazegrid" id="mazeGrid"></div>' +
    '<div class="card stickerboard"><div class="stickerhead">' +
      '<h3 class="cardtitle">🏅 도경이 스티커판</h3>' +
      '<div class="stickerstar"><b id="stickerNum">0</b> / <span id="stickerMax">0</span> 개</div></div>' +
      '<div class="stickers" id="stickerGrid"></div>' +
      '<p class="tiny-note">별을 하나 딸 때마다 도장이 하나씩 찍혀요.</p></div>';
  buildMazePanel();
  buildStickerBoard();

  const sm = $('#stickerMax'); if(sm) sm.textContent = String(ITEMS.length);

  initSound();
  refresh();

  // 문서 전체 이벤트 위임
  document.addEventListener('click', function(e){
    const opt = e.target.closest('.opt');
    if(opt){ handleOpt(opt); return; }
    const tok = e.target.closest('.otoken');
    if(tok){ handleToken(tok); return; }
    const chip = e.target.closest('.wordchip[data-item]');
    if(chip){
      audio();
      selectWord(chip.getAttribute('data-area'), chip.getAttribute('data-id'));
      const paper = $('#wPaper');
      if(paper && window.matchMedia('(max-width: 699px)').matches) paper.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    const ab = e.target.closest('.abcbtn[data-l]');
    if(ab){ audio(); selectAbc(ab.getAttribute('data-l')); return; }
  });

  if(document.fonts && document.fonts.ready && document.fonts.ready.then){
    document.fonts.ready.then(function(){
      inkCache = {};
      if(wCur) paintCurrent();
      if(abcCur) paintAbc();
    });
  }

  let saved = null;
  try{ saved = window.sessionStorage.getItem('dok.tab'); }catch(e){}
  const hash = (location.hash || '').replace('#', '');
  if(hash && document.getElementById('panel-' + hash)) saved = hash;
  const qs = new URLSearchParams(location.search).get('tab');
  if(qs && document.getElementById('panel-' + qs)) saved = qs;
  if(saved) activate(saved);

  window.addEventListener('resize', function(){ pads.forEach(function(p){ p.resize(); }); });
  window.addEventListener('orientationchange', function(){
    setTimeout(function(){ pads.forEach(function(p){ p.resize(); }); }, 260);
  });
  document.addEventListener('pointerdown', function once(){
    audio();
    document.removeEventListener('pointerdown', once);
  });
  requestAnimationFrame(function(){ pads.forEach(function(p){ p.resize(); }); });
  registerSW();
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
}else{
  init();
}

})();
