<template>
  <div class="h-[350px] rounded-[16px] overflow-hidden relative">
    <img :src="image" alt="promo" class="absolute inset-0 w-full h-full object-cover" />
    <div class="absolute inset-0 bg-black/40"></div>

    <div class="absolute left-6 bottom-20 w-50 text-white">
      <h3 class="text-[20px] font-title tracking-[1px]">{{ title }}</h3>
      <p class="text-[12px] opacity-80 mt-1">{{ subtitle }}</p>
    </div>

    <router-link
      :to="ctaText"
      :class="[
        'w-7/12 absolute left-6 bottom-9 px-3 py-2 rounded-[24px] text-[9px] font-semibold text-center',
        ctaClass,
      ]"
    >
      Agendar
    </router-link>

    <div
      :class="[
        'absolute left-6 top-6 -translate-y-2 px-2 py-1 rounded-full text-[12px]',
        ctaClassBadget,
      ]"
    >
      {{ badge }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  image: { type: String, required: true },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  badge: { type: String, default: '' },
  ctaText: { type: String, default: 'Ver Promoción' },
  ctaColor: { type: String, default: '#10cbe0' },
})

import { computed } from 'vue'

const ctaClass = computed(() => {
  const color = props.ctaColor || '#10cbe0'
  // Inline style class string using style attribute would be ideal, but sticking to Tailwind utilities and inline style
  return {
    'bg-[#10cbe0] text-white': color === '#10cbe0',
    'bg-[#2c6dba] text-white': color === '#2c6dba',
    'bg-[#575756] text-white': color === '#575756',
  }
})

const ctaClassBadget = computed(() => {
  const color = props.ctaColor || '#10cbe0'
  // Inline style class string using style attribute would be ideal, but sticking to Tailwind utilities and inline style
  return {
    'bg-[#10cbe0]/40 text-white': color === '#10cbe0',
    'bg-[#2c6dba]/40  text-white': color === '#2c6dba',
    'bg-[#575756]/40  text-white': color === '#575756',
  }
})
</script>

<style scoped>
/* ctaClass returns object; use style binding where needed in templates if necessary. */
</style>
