<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue'
import logo from '../assets/rayan.png'
import { useStationArtwork } from '../composables/useStationArtwork'

const props = withDefaults(defineProps<{
  title?: string
  streamUrl?: string
  backupUrl?: string
  artworkUrl?: string
  fallbackArtwork?: string
}>(), {
  title: 'Rayan FM Media Player',
  streamUrl: 'https://broadcast.shoutstream.co.uk/stream/8078',
  backupUrl: 'https://broadcast.shoutstream.co.uk:8078/stream',
  artworkUrl: 'https://broadcast.shoutstream.co.uk:8078/playingart?sid=1',
  fallbackArtwork: logo
})
const emit = defineEmits(['playing', 'pause', 'error'])
const artwork = useStationArtwork(() => props.artworkUrl, () => props.fallbackArtwork)
const audio = ref<HTMLAudioElement>()
const failed = ref(false)
const playing = ref(false)
function metadata() {
  if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: props.title, artwork: [{ src: artwork.value }]
    })
  }
}
function started() {
  playing.value = true
  failed.value = false
  metadata()
  emit('playing')
}
function stopped() { playing.value = false; emit('pause') }
function error() { playing.value = false; failed.value = true; emit('error') }
function retry() {
  failed.value = false
  audio.value?.load()
  audio.value?.play().catch(error)
}
watch(artwork, () => { if (playing.value) metadata() })
watch(() => [props.streamUrl, props.backupUrl], () => {
  failed.value = playing.value = false
  audio.value?.load()
}, { flush: 'post' })
onBeforeUnmount(() => audio.value?.pause())
</script>

<template>
  <section :aria-label="title" class="grid w-full max-w-sm justify-items-center gap-6 rounded-[2rem] border border-slate-200/80 bg-white px-5 py-8 text-[#25397c] shadow-[0_22px_65px_-25px_#25397c40]">
    <img :src="artwork" :alt="title + ' artwork'" width="180" height="180"
      referrerpolicy="no-referrer" class="aspect-square rounded-3xl object-cover"
      @error="artwork = logo">
    <h1 class="text-center text-lg font-semibold tracking-tight">{{ title }}</h1>
    <audio ref="audio" controls preload="none" :aria-label="title" class="w-full min-w-0"
      @playing="started" @pause="stopped" @error="error">
      <source :src="streamUrl">
      <source v-if="backupUrl" :src="backupUrl">
    </audio>
    <button v-if="failed" class="rounded-full bg-[#25397c] px-5 py-2 text-sm text-white" @click="retry">
      Retry playback
    </button>
  </section>
</template>
