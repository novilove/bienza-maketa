<template>
  <div>
    <!-- Header -->
    <div class="flex items-center gap-4 my-12">
      <button @click="goBack" class="p-2 rounded-full bg-white shadow-sm">
        <span class="material-icons text-[#8d8d8d]">chevron_left</span>
      </button>
      <h1
        class="text-[32px] sm:text-[32px] lg:text-[48px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[2px]"
      >
        {{ title }}
      </h1>
    </div>

    <!-- Services list -->
    <div class="grid lg:grid-cols-2 sm:grid-cols-1">
      <ServiceCard v-for="(s, i) in services" :key="i" :service="s" @book="onBook" :title="title" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() {
  router.back()
}
import ServiceCard from './ServiceCard.vue'
const props = defineProps({
  title: { type: String, default: 'Especialidad' },
  services: { type: Array, default: () => [] },
  ctaText: { type: String, default: 'Agendar ahora' },
})
const emit = defineEmits(['book', 'back', 'book-all'])
function onBook(service) {
  emit('book', service)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
input,
p,
div {
  font-family: 'Open Sans', sans-serif;
}
</style>
