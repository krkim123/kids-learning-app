/* 도경이 놀이 학습지 · 서비스워커
   - 첫 방문에 앱 껍데기 전체를 미리 저장해 인터넷 없이도 100% 열림
   - 화면 이동은 네트워크 우선(3초 뒤 저장본), 나머지는 저장본 먼저 + 뒤에서 갱신
   - PDF는 열 때 저장해 두고, 인터넷이 없으면 저장본으로 보여 줌 */
const VERSION = 'dok-workbook-v1.0.5';
const PREFIX = 'dok-workbook-';
const CORE = [
  './',
  './index.html',
  './styles.css?v=1.0.4',
  './data.js?v=1.0.4',
  './app.js?v=1.0.4',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon.png',
  './fonts/jua-subset.woff2',
  './fonts/gaegu-subset.woff2',
  './fonts/gaegu-bold-subset.woff2'
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(VERSION).then(function(cache){
      /* HTTP 캐시에 남은 옛 파일을 쓰지 않도록 새로 받아 옵니다 */
      const fresh = CORE.map(function(u){ return new Request(u, { cache: 'reload' }); });
      return cache.addAll(fresh);
    }).then(function(){
      return self.skipWaiting();
    }).catch(function(){
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        if(k.indexOf(PREFIX) === 0 && k !== VERSION) return caches.delete(k);
        return null;
      }));
    }).then(function(){
      return self.clients.claim();
    })
  );
});

function putInCache(req, res){
  try{
    if(res && res.ok && res.type === 'basic'){
      const copy = res.clone();
      caches.open(VERSION).then(function(cache){ cache.put(req, copy); }).catch(function(){});
    }
  }catch(e){}
  return res;
}

/* 네트워크 우선 + 3초 제한, 실패하면 저장본 */
function networkFirst(req, fallback){
  return new Promise(function(resolve){
    let settled = false;
    const timer = setTimeout(function(){
      if(settled) return;
      settled = true;
      caches.match(fallback || req).then(function(hit){
        resolve(hit || fetch(req).catch(function(){ return Response.error(); }));
      });
    }, 3000);
    fetch(req, { cache: 'no-cache' }).then(function(res){
      if(settled) return;
      settled = true;
      clearTimeout(timer);
      putInCache(req, res.clone());
      resolve(res);
    }).catch(function(){
      if(settled) return;
      settled = true;
      clearTimeout(timer);
      caches.match(fallback || req).then(function(hit){
        resolve(hit || caches.match(req).then(function(h2){
          return h2 || new Response('오프라인이에요. 앱을 한 번 열어 두면 인터넷 없이도 쓸 수 있어요.', {
            status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        }));
      });
    });
  });
}

/* 저장본 먼저 보여 주고, 뒤에서 새 파일로 갱신 */
function cacheFirst(req){
  return caches.match(req).then(function(hit){
    const net = fetch(req, { cache: 'no-cache' }).then(function(res){ return putInCache(req, res); }).catch(function(){ return null; });
    if(hit) return hit;
    return net.then(function(res){
      if(res) return res;
      return caches.match('./index.html').then(function(idx){ return idx || Response.error(); });
    });
  });
}

self.addEventListener('fetch', function(event){
  const req = event.request;
  if(req.method !== 'GET') return;

  let url;
  try{ url = new URL(req.url); }catch(e){ return; }
  if(url.origin !== self.location.origin) return;

  // 화면 이동
  if(req.mode === 'navigate'){
    event.respondWith(networkFirst(req, './index.html'));
    return;
  }

  // PDF는 범위 요청이 있어 네트워크 우선
  if(/\.pdf($|\?)/i.test(url.pathname)){
    event.respondWith(networkFirst(req, req));
    return;
  }

  event.respondWith(cacheFirst(req));
});
