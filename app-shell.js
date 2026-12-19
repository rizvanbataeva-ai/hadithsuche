// What the website needs to behave like an installed program. The site's own files stay untouched.
(() => {
  'use strict'
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {})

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
