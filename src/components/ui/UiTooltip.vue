<script setup>
defineProps({
  text: String, // El mensaje que aparecerá
  position: { type: String, default: 'top' }, // top, bottom, etc.
})

const positions = {
  top: '-top-12 left-1/2 -translate-x-1/2',
  bottom: '-bottom-12 left-1/2 -translate-x-1/2',
}
</script>

<template>
  <div class="relative group inline-block">
    <slot />

    <div
      :class="[
        'absolute invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 z-50',
        'bg-white border border-[#10CBDE]/20 shadow-xl rounded-[15px] px-4 py-2 w-max max-w-[200px]',
        positions[position],
      ]"
    >
      <p class="text-[#575756] text-xs font-semibold text-center leading-tight">
        {{ text }}
      </p>

      <div
        v-if="position === 'top'"
        class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-[#10CBDE]/20 rotate-45"
      ></div>
    </div>
  </div>
</template>

<style scoped>
/* Evita que el popover parpadee si el mouse pasa por el espacio vacío */
.group:hover .invisible {
  pointer-events: none;
}
</style>
