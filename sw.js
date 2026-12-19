// Keeps the whole app on the phone, so it opens and plays without internet.
// make-app.mjs fills in the two placeholders. A changed file gives a new version,
// which is loaded in the background and used from the next start on.
const VERSION = '24e2a28b30db'
const FILES = ["./","FONT-LICENSE.txt","app.js","apple-touch-icon.png","audio/b1.mp3","audio/b10.mp3","audio/b13.mp3","audio/b52.mp3","audio/d48.mp3","audio/f10.mp3","audio/m55.mp3","audio/t1.mp3","demo.js","fonts.css","interface.css","viewport.css","app-shell.js","icon-192.png","icon-512.png","manifest.webmanifest"]
const PREFIX = 'hadithsuche-'
const CACHE = PREFIX + VERSION

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(answer(request))
})

async function answer(request) {
  const cache = await caches.open(CACHE)
  const saved = await cache.match(request.mode === 'navigate' ? './' : request.url, { ignoreSearch: true })
  if (!saved) return fetch(request)
  const range = request.headers.get('range')
  return range ? part(saved, range) : saved
}

// Safari asks for audio in pieces and refuses to play it without a proper 206 answer.
async function part(response, range) {
  const data = await response.arrayBuffer()
  const size = data.byteLength
  const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim())
  if (!match || (!match[1] && !match[2])) return new Response(data, { headers: response.headers })
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } })
  return new Response(data.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  })
}
