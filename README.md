# Rayan FM Media Player

Vue 3 component with a Nuxt 4 demo and Tailwind CSS 4 styling.

[Open the player](https://moneersh.github.io/Rayan-FM-without-Moneer/Rayan-FM-Media-Player/)

## Development

Use Node 24. Run `npm ci` and `npm run dev`. For a static build run `npm run generate`. For this repository run `npm run pages` and copy the contents of `.output/public/` to `Rayan-FM-Media-Player/`. Keep .nojekyll at the repository root.

## Use in a Vue 3 or Nuxt project

Copy app/components/RayanFMPlayer.vue, app/composables/useStationArtwork.ts and app/assets/rayan.png into the equivalent sibling directories in the host application. Include Tailwind 4 and ensure it scans the component. Nuxt auto-imports the component. In Vue use an explicit import.

```vue
<script setup>
import RayanFMPlayer from './components/RayanFMPlayer.vue'
</script>
<template>
  <RayanFMPlayer title="Rayan FM Media Player" />
</template>
```

Optional string props are title, streamUrl, backupUrl, artworkUrl and fallbackArtwork. Set backupUrl or artworkUrl to an empty string to disable that feature. The artwork endpoint must return an image and support a cache-busting t parameter. It is checked every 30 seconds while visible. The bundled station artwork is the default fallback. The browser selects audio sources and playback starts on user input. Listen for playing, pause and error events. Use a single audio player per page to avoid overlapping playback and conflicting media session metadata.
