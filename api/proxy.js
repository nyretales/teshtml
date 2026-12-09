// Proxy sederhana untuk Vercel (Edge Function). Dipanggil: /api/proxy?url=https://situs/halaman
// Opsional: set env ALLOWED_HOSTS di Vercel (mis. "oxis.org") agar hanya situs itu yang boleh diambil.
export const config = { runtime: 'edge' };

const PRIVATE = /^(localhost|.*\.local|.*\.internal|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[?::1\]?$|\[?f[cd][0-9a-f]{2}:)/i;

function reject(status, msg) {
  return new Response(msg, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
}

export default async function handler(req) {
  if (req.method !== 'GET') return reject(405, 'Hanya GET');
  const site = req.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return reject(403, 'Hanya untuk halaman ini sendiri');

  const target = new URL(req.url).searchParams.get('url');
  if (!target) return reject(400, 'Parameter url wajib');

  const allow = (process.env.ALLOWED_HOSTS || '').split(',').map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
  function check(u) {
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return 'Protokol tidak didukung';
    if (PRIVATE.test(u.hostname)) return 'Alamat internal tidak diizinkan';
    if (allow.length && !allow.some(function (h) { return u.hostname === h || u.hostname.endsWith('.' + h); })) return 'Domain tidak ada di ALLOWED_HOSTS';
    return '';
  }

  let u;
  try { u = new URL(target); } catch (e) { return reject(400, 'url tidak valid'); }

  let res;
  for (let i = 0; i < 6; i++) {
    const why = check(u);
    if (why) return reject(403, why);
    try {
      res = await fetch(u.href, {
        redirect: 'manual',
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; PengambilArtikel/1.0)', accept: req.headers.get('accept') || '*/*' }
      });
    } catch (e) { return reject(502, 'Gagal mengambil: ' + e.message); }
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      try { u = new URL(res.headers.get('location'), u); } catch (e) { return reject(502, 'Redirect tidak valid'); }
      continue;
    }
    break;
  }

  const h = new Headers();
  h.set('content-type', res.headers.get('content-type') || 'application/octet-stream');
  h.set('cache-control', 'no-store');
  h.set('x-final-url', u.href);
  const len = res.headers.get('content-length');
  if (len && !res.headers.get('content-encoding')) h.set('content-length', len);
  return new Response(res.body, { status: res.status, headers: h });
}
