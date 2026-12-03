<template>
  <footer
    v-if="$nav.currentPage > 1"
    class="absolute bottom-0 left-0 right-0 px-14 py-3 flex justify-between text-xs opacity-50"
  >
    <span class="flex items-center gap-2">
      <img src="/logo-buzzi.png" class="h-6" />
      <span class="opacity-70">I Grafi · Prof. Matteo Gemignani</span>
    </span>
    <span class="opacity-70"><SlideCurrentNo /> / <SlidesTotal /></span>
  </footer>
</template>