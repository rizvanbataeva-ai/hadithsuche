// Keeps the whole app on the phone, so it opens and plays without internet.
// make-app.mjs fills in the three placeholders. A changed file gives a new version,
// which is loaded in the background and used from the next start on, or as soon as the
// program is put aside (app-shell.js asks for it). The trial version with its eight texts
// is replaced at once.
const VERSION = 'c99094c15d1b'
const FILES = ["./","FONT-LICENSE.txt","apple-touch-icon.png","fonts.css","interface.css","viewport.css","app.js","audio/b3271.mp3","audio/f10.mp3","audio/m1333e-ru.mp3","data.js","desk.css","desk.js","full.css","names-ru.js","search.js","voice.js","words.js","data/files.js","app-shell.js","icon-192.png","icon-512.png","manifest.webmanifest"]
const TEXTS = ["data/ar.7b2715ccd4.bin","data/core.6878e27d30.bin","data/find.7d84d7d624.bin","data/more.cb1a8a6e9c.bin","data/ru.b94698ab57.bin"].map(file => new URL(file, self.registration.scope).href)
const DATA = 'hadithsuche-data'   // filled by the page (data.js) or here, whoever is first
const PREFIX = 'hadithsuche-'
const CACHE = PREFIX + VERSION

// The trial version is the only one that ever kept a file called demo.js.
async function isTrial() {
  for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE && await (await caches.open(key)).match('demo.js')) return true
  return false
}

self.addEventListener('message', event => { if (event.data === 'take over') self.skipWaiting() })

self.addEventListener('install', event => {
  event.waitUntil(Promise.all([
    caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))),
    caches.open(DATA).then(async cache => {
      for (const url of TEXTS) if (!await cache.match(url)) await cache.add(url)
    })
  ]).then(isTrial).then(trial => trial && self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    isTrial().then(async trial => {
      const keys = await caches.keys()
      await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE && key !== DATA).map(key => caches.delete(key)))
      const cache = await caches.open(DATA)
      for (const request of await cache.keys()) if (!TEXTS.includes(request.url)) await cache.delete(request)
      await self.clients.claim()
      if (trial) for (const page of await self.clients.matchAll({ type: 'window' })) page.navigate(page.url).catch(() => {})
    })
  )
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(answer(request))
})

async function answer(request) {
  const cache = await caches.open(CACHE)
  const saved = TEXTS.includes(request.url) ? await (await caches.open(DATA)).match(request.url)
    : await cache.match(request.mode === 'navigate' ? './' : request.url, { ignoreSearch: true })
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
