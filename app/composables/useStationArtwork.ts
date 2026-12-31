import { onMounted, onBeforeUnmount, ref, watch } from 'vue'

export function useStationArtwork(endpoint: () => string, fallback: () => string) {
  const artwork = ref(fallback())
  let interval: ReturnType<typeof setInterval>
  let cancel = () => {}
  function refresh() {
    cancel()
    if (!endpoint()) { artwork.value = fallback(); return }
    const url = new URL(endpoint(), document.baseURI)
    url.searchParams.set('t', String(Math.floor(Date.now() / 30000)))
    const img = new Image()
    img.referrerPolicy = 'no-referrer'
    const timeout = setTimeout(fail, 9000)
    cancel = () => {
      clearTimeout(timeout)
      img.onload = img.onerror = null
    }
    function fail() { cancel(); artwork.value = fallback() }
    img.onerror = fail
    img.onload = () => {
      cancel()
      artwork.value = img.naturalWidth > 1 && img.naturalHeight > 1 ? img.src : fallback()
    }
    img.src = url.href
  }
  function visible() { if (!document.hidden) refresh() }
  onMounted(() => {
    refresh()
    interval = setInterval(visible, 30000)
    document.addEventListener('visibilitychange', visible)
  })
  watch([endpoint, fallback], refresh)
  onBeforeUnmount(() => {
    cancel()
    clearInterval(interval)
    document.removeEventListener('visibilitychange', visible)
  })
  return artwork
}
