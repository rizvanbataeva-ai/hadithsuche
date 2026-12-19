// What the website needs to behave like an installed program. The site's own files stay untouched.
(() => {
  'use strict'
  // Only after the texts have arrived, so nothing is loaded twice.
  if ('serviceWorker' in navigator) addEventListener('hadith-ready', async () => {
    const worker = navigator.serviceWorker
    const registration = await worker.register('sw.js').catch(() => null)
    if (!registration) return
    let renewing = false, checked = Date.now()
    worker.addEventListener('controllerchange', () => { if (renewing) location.reload() })
    // A new version takes over while the program is put aside, but never in the middle of reading or listening.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        const busy = document.querySelector('.lr-open') || document.querySelector('.hs-dialog:not([hidden])') || !document.querySelector('audio').paused || window.speechSynthesis?.speaking
        if (registration.waiting && !busy) { renewing = true; registration.waiting.postMessage('take over') }
      } else if (Date.now() - checked > 36e5) { checked = Date.now(); registration.update().catch(() => {}) }
    })
  }, { once: true })

  const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches
  if (!installed) return

  // Ask the system to keep favourites and history when storage runs low.
  navigator.storage?.persist?.().catch(() => {})

  // An installed iPhone app has no download bar and no back button, so "Bild sichern" uses the share sheet.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[download]')
    if (!link || navigator.standalone !== true || !link.href.startsWith('data:image/png;base64,')) return
    const bytes = Uint8Array.from(atob(link.href.split(',')[1]), char => char.charCodeAt(0))
    const files = [new File([bytes], link.download || 'HadithSuche.png', { type: 'image/png' })]
    if (!navigator.canShare?.({ files })) return
    event.preventDefault()
    navigator.share({ files }).catch(() => {})
  })
})()
