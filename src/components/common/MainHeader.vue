<template>
  <!--   <div
    class="bg-white content-stretch flex h-[67px] items-center justify-between p-[24px] sticky w-full"
    data-node-id="52:3202"
  > -->
  <div
    class="bg-white content-stretch flex h-[67px] items-center justify-between p-[24px] sticky top-0 left-0 z-50 w-full"
    data-node-id="52:3202"
  >
    <!-- Logo Section -->
    <div class="content-stretch flex gap-[3.519px] items-center relative shrink-0">
      <!-- Isologo -->
      <router-link to="/" class="h-[40px] relative shrink-0 w-[90px]">
        <img :src="logoIsoImage" alt="Bienza Isologo" class="w-full h-full object-cover" />
      </router-link>
    </div>

    <!-- Right Container with Location and Menu Icon -->
    <div class="content-stretch flex gap-[16px] items-center justify-center relative shrink-0">
      <!-- Location Icon -->
      <!--  <div
        class="w-[40px] h-[40px] rounded-full bg-[rgba(16,203,222,0.08)] flex items-center justify-center flex-shrink-0"
      > -->
      <UiTooltip text="Centro de contacto" position="bottom">
        <router-link
          data-bs-toggle="popover"
          data-bs-trigger="hover focus"
          to="/sucursal"
          class="w-[40px] h-[40px] rounded-full bg-[rgba(16,203,222,0.08)] flex items-center justify-center flex-shrink-0"
        >
          <img :src="locationIcon" alt="sucursales" class="w-[24px] h-[24px] object-contain" />
        </router-link>
      </UiTooltip>
      <!-- Menu Icon -->
      <UiTooltip text="Menu" position="bottom">
        <button
          @click="$emit('toggle')"
          class="h-[31px] relative shrink-0 w-[31px] hover:opacity-70 transition-opacity"
          aria-label="Toggle menu"
        >
          <img :src="menuIcon" alt="Menu" class="w-full h-full object-contain" />
        </button>
      </UiTooltip>
    </div>
  </div>
</template>

<script setup>
import UiTooltip from '../ui/UiTooltip.vue'

const logoIsoImage = 'src/assets/logos/Logo_v2.png'
const locationIcon = 'src/assets/icons/ubicacion.png'
const menuIcon = 'src/assets/icons/menu.png'

defineEmits(['toggle'])
</script>
<style>
.logo.js {
  background-image: url('../../assets/logo.svg');
  width: 150%;
  height: 150%;
}
</style>
