// ===== 검색 노출(SEO) 처리 — 탬블 2026-11 =====
// 1) www 주소는 대표 주소로 301  2) 네이버·구글 소유확인 파일은 .html 그대로 200
// 3) 검색로봇에게는 방문자 화면을 미리 그려 둔 seo/*.html 을 보냄(내용 동일)  4) 페이지별 canonical·제목·설명 정리
const SEO_APEX = 'thebommbeauty.co.kr';
const SEO_BOT = /Yeti|NaverBot|Googlebot|Google-InspectionTool|AdsBot-Google|Storebot-Google|bingbot|BingPreview|msnbot|Daumoa|Daum|kakaotalk-scrap|Applebot|DuckDuckBot|YandexBot|Baiduspider|Slurp|facebookexternalhit|Twitterbot|LinkedInBot|Pinterest/i;
const SEO_PAGES = {"":{"file":"home","path":"/"},"brand":{"file":"brand","path":"/brand"},"program":{"file":"program","path":"/program"},"correction":{"file":"correction","path":"/correction"},"cases":{"file":"cases","path":"/cases"},"contact":{"file":"contact","path":"/contact"}};
// 페이지별 제목·설명 (비어 있으면 원래 값 유지)
const SEO_META = {
 "": {
  "title": "수원 눈썹문신·두피문신·입술 반영구 | 더봄뷰티",
  "desc": "수원 더봄뷰티. 얼굴형과 현재 상태를 살펴 눈썹문신, 입술·아이라인 반영구, 두피문신과 잔흔 수정·복원을 상담합니다."
 },
 "brand": {
  "title": "수원 반영구 스튜디오 더봄뷰티, 대표원장 장형겸",
  "desc": "수원 반영구 스튜디오 더봄뷰티는 얼굴형과 피부 상태, 기존 반영구의 흔적을 함께 살펴 디자인을 제안합니다."
 },
 "program": {
  "title": "수원 눈썹 반영구·입술·아이라인·두피 시술 | 더봄뷰티",
  "desc": "더봄뷰티의 눈썹 반영구, 입술, 아이라인, 두피문신, 잔흔 수정·복원 다섯 가지 프로그램을 수원 팔달에서 상담합니다."
 },
 "correction": {
  "title": "수원 반영구 잔흔 수정·복원 상담 | 더봄뷰티",
  "desc": "기존 반영구의 잔흔과 변색, 형태가 고민이라면 수원 더봄뷰티에서 현재 상태를 먼저 확인하고 가능한 범위를 안내받으세요."
 },
 "cases": {
  "title": "수원 입술문신·눈썹문신 작업 사례와 후기 | 더봄뷰티",
  "desc": "수원 더봄뷰티의 입술문신·눈썹문신·아이라인·수정 복원 실제 작업 사례와 후기. 같은 조건에서 촬영해 비교합니다."
 },
 "contact": {
  "title": "더봄뷰티 상담·예약·오시는 길 | 수원 팔달",
  "desc": "더봄뷰티 상담·예약과 오시는 길. 경기 수원시 팔달구 팔달로 69, 1동 403호. 월–금 10–19시, 토 10–18시."
 }
};
const SEO_SCHEMA = "{\"@context\":\"https://schema.org\",\"@type\":\"BeautySalon\",\"name\":\"더봄뷰티 THE BOM BEAUTY\",\"url\":\"https://thebommbeauty.co.kr/\",\"telephone\":\"+82-10-4131-2490\",\"image\":\"https://thebommbeauty.co.kr/favicon-512.png\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"팔달로 69, 1동 403호 (고등동, 수원라임스퀘어)\",\"addressLocality\":\"수원시 팔달구\",\"addressRegion\":\"경기도\",\"postalCode\":\"16452\",\"addressCountry\":\"KR\"},\"openingHoursSpecification\":[{\"@type\":\"OpeningHoursSpecification\",\"dayOfWeek\":[\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\"],\"opens\":\"10:00\",\"closes\":\"19:00\"},{\"@type\":\"OpeningHoursSpecification\",\"dayOfWeek\":\"Saturday\",\"opens\":\"10:00\",\"closes\":\"18:00\"}],\"sameAs\":[\"https://www.instagram.com/thebomm_beauty\",\"https://thebommacademy.co.kr/\",\"https://thebommrecorrection.co.kr/\"]}";
const seoEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function seoKey(p) { return p.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '').replace(/^index$/, ''); }
function seoSetMeta(html, attr, name, content) {
  const re = new RegExp('<meta[^>]+' + attr + '="' + name + '"[^>]*>', 'i');
  const tag = '<meta ' + attr + '="' + name + '" content="' + seoEsc(content) + '">';
  return re.test(html) ? html.replace(re, tag) : html.replace(/<\/head>/i, tag + '\n</head>');
}
function seoFix(html, key) {
  const pg = SEO_PAGES[key];
  if (!pg) return html;
  const canon = 'https://' + SEO_APEX + pg.path;
  html = /<link[^>]+rel="canonical"[^>]*>/i.test(html)
    ? html.replace(/<link[^>]+rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + canon + '">')
    : html.replace(/<\/head>/i, '<link rel="canonical" href="' + canon + '">\n</head>');
  html = seoSetMeta(html, 'property', 'og:url', canon);
  const m = SEO_META[key];
  if (m && m.title) {
    html = /<title>[\s\S]*?<\/title>/i.test(html) ? html.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + seoEsc(m.title) + '</title>') : html.replace(/<\/head>/i, '<title>' + seoEsc(m.title) + '</title>\n</head>');
    html = seoSetMeta(html, 'property', 'og:title', m.title);
  }
  if (m && m.desc) {
    html = seoSetMeta(html, 'name', 'description', m.desc);
    html = seoSetMeta(html, 'property', 'og:description', m.desc);
  }
  if (!/application\/ld\+json/i.test(html)) html = html.replace(/<\/head>/i, '<script type="application/ld+json">' + SEO_SCHEMA + '</script>\n</head>');
  return html;
}


// [모든 방문자 동일 HTML] 미리 그린 본문(seo/*.html)을 방문자 HTML에도 넣고(id="sj-ssr"),
// 화면을 그리는 스크립트가 실제 화면을 다 그리면 미리 그린 본문을 뺍니다. 로봇과 사람이 같은 HTML 을 받습니다.
const SSR_ROOT = 'dc-root';
// 미리 그린 본문은 PC 폭으로 그려져 있어서, 모바일에서 화면이 바뀌기 전 잠깐 동안 PC 전용 요소만 가립니다.
const SSR_MCSS = '#sj-ssr header nav,#sj-ssr header a[href^="https://naver.me"]';
const SSR_SWAP = '<script>(function(){var T=0,mo;function n(e){return e?(e.textContent||"").replace(/\\s+/g,"").length:0}function done(){var s=document.getElementById("sj-ssr");if(s){s.remove();try{performance.mark("sj-ssr-done")}catch(e){}}document.documentElement.classList.remove("sj-ssr-on");if(mo)mo.disconnect()}function go(){var s=document.getElementById("sj-ssr");if(!s)return done();if(!T)T=n(s);var r=document.getElementById(SSR_ROOT_ID);if(r&&n(r)>=T*0.6)done()}document.addEventListener("DOMContentLoaded",function(){mo=new MutationObserver(go);mo.observe(document.body,{childList:true,subtree:true});go();setTimeout(function(){var r=document.getElementById(SSR_ROOT_ID);if(r&&n(r)>200)done()},6000)})})();</script>';
async function addSsr(ctx, url, key, html) {
  try {
    const r = await ctx.env.ASSETS.fetch(new URL('/seo/' + key, url));
    if (!r.ok) return html;
    const seo = await r.text();
    const head = seo.slice(0, seo.indexOf('<body'));
    const css = (head.match(/<style[\s\S]*?<\/style>|<link[^>]+rel="stylesheet"[^>]*>/gi) || []).join('');
    const bs = seo.indexOf('>', seo.indexOf('<body')) + 1;
    let body = seo.slice(bs, seo.lastIndexOf('</body>'));
    const nav = (body.match(/<nav class="sj-seo-nav"[\s\S]*?<\/nav>/) || [''])[0];
    if (nav) body = body.replace(nav, '') + nav.replace('<nav class="sj-seo-nav"', '<nav class="sj-seo-nav" style="max-width:1200px;margin:40px auto;padding:0 20px;font-size:13px;line-height:2"');
    try { if (typeof loadCms === 'function' && typeof inject === 'function') { const d = await loadCms(ctx, url); body = inject(body, { text: d.text }); } } catch (e) {}
    body = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<\/?x-dc[^>]*>/gi, '')
      .replace(new RegExp(' id="' + SSR_ROOT + '"'), ' data-ssr-root="1"');
    const swap = SSR_SWAP.replace(/SSR_ROOT_ID/g, JSON.stringify(SSR_ROOT));
    html = html.replace(/<\/head>/i, () => css + '<style>html.sj-ssr-on x-dc{display:none}' + (SSR_MCSS ? '@media (max-width:759.98px){' + SSR_MCSS + '{display:none!important}}' : '') + '</style>' + swap + '</head>');
    html = html.replace(/<html([^>]*)>/i, (m, a) => '<html' + a + ' class="sj-ssr-on">');
    const at = html.search(/<x-dc[\s>]/i);
    if (at < 0) return html;
    return html.slice(0, at) + '<div id="sj-ssr">' + body + '</div>' + html.slice(at);
  } catch (e) { return html; }
}

export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  const p = url.pathname;
  // 임시 주소(thebombeauty.pages.dev)로 들어오면 대표 도메인으로 영구 이동 (검색 중복 방지)
  if (url.hostname === 'thebombeauty.pages.dev') return Response.redirect('https://thebommbeauty.co.kr' + p + url.search, 301);
  if (url.hostname === 'www.' + SEO_APEX) return Response.redirect('https://' + SEO_APEX + p + url.search, 301);
  if (/^\/(naver|google)[0-9a-f]+\.html$/.test(p)) {
    const r = await ctx.env.ASSETS.fetch(new URL(p.replace(/\.html$/, ''), url));
    if (r.ok) return new Response(await r.text(), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
  }
  if (p === '/seo' || p.startsWith('/seo/')) return new Response('Not found', { status: 404 });
  const key = seoKey(p);
  const pg = SEO_PAGES[key];
  const isRead = ctx.request.method === 'GET' || ctx.request.method === 'HEAD';
  const res = await siteOnRequest(ctx);
  if (!pg) return res;
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html') || res.status !== 200) return res;
  let page = await res.text();
  page = await addSsr(ctx, url, pg.file, page);
  const html = seoFix(page, key);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('etag');
  headers.set('x-sj-render', 'ssr');
  return new Response(html, { status: 200, headers });
}
// ===== 아래는 원래 미들웨어 (편집 모드 내용 반영) =====
// 관리자에서 바꾼 내용(content/*.json)을 페이지에 넣어주는 클라우드플레어 미들웨어.
// window.__CMS = { text, media } 로 넣고, /assets/sj-cms.js 가 화면에 반영합니다.
// 바꾼 문구는 서버에서도 미리 바꿔서 보내 검색엔진이 새 문구를 읽을 수 있게 합니다(글자 하나로 된 단순 문구만).
const FILES = ['text', 'media'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function loadCms(ctx, url) {
  const data = {};
  await Promise.all(FILES.map(async (name) => {
    try {
      const r = await ctx.env.ASSETS.fetch(new URL('/content/' + name + '.json', url));
      if (r.ok) data[name] = await r.json();
    } catch (e) { /* 파일이 없으면 건너뜀 */ }
  }));
  return data;
}

export function inject(html, data, extraHead = '', serverText = true) {
  const T = serverText ? ((data.text && data.text.t) || {}) : {};
  for (const [from, to] of Object.entries(T)) {
    if (!from || from.includes('\n') || to.includes('\n') || from.length < 2) continue;
    html = html.split('>' + esc(from) + '<').join('>' + esc(to) + '<');
  }
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return html.replace(/<head>/i, (m) => m + extraHead + '<script>window.__CMS=' + json + ';</script>');
}

async function siteOnRequest(ctx) {
  const url = new URL(ctx.request.url);
  const p = url.pathname;
  if (p.startsWith('/edit') || p.startsWith('/api/') || p.startsWith('/assets/') || p.startsWith('/content/')) return ctx.next();
  const res = await ctx.next();
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html') || p.endsWith('.dc.html') || res.status !== 200) return res;
  const data = await loadCms(ctx, url);
  const html = inject(await res.text(), data);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('etag');
  return new Response(html, { status: res.status, headers });
}
