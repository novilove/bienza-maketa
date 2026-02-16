<template>
  <!-- Backdrop overlay -->
  <Transition name="fade">
    <div
      v-if="isOpen"
      @click="handleBackdropClick"
      class="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60]"
    ></div>
  </Transition>
  <!-- Sidebar -->
  <aside
    :class="[
      'fixed left-0 top-0 h-screen w-[332px] bg-white shadow-lg z-[70] flex flex-col transition-transform duration-300 ease-in-out ',
      isOpen ? 'translate-x-0' : '-translate-x-full',
    ]"
  >
    <!-- Header with Logo and Close Button -->
    <div
      class="h-[104px] flex items-center justify-between px-[24px] py-[44px] border-b border-[#f4f4f5]"
    >
      <!-- Logo -->
      <div class="flex gap-[3.519px] items-center">
        <!--         <div class="h-[41.937px] w-[41.791px]">
          <img :src="logoIsoImage" alt="Bienza Logo" class="w-full h-full object-contain" />
        </div> -->
        <div class="h-[40px] relative shrink-0 w-[90px]">
          <img :src="logoImage" alt="Bienza" class="w-full h-full object-contain" />
        </div>
      </div>

      <!-- Close Button -->
      <button
        @click="handleClose"
        class="rounded-full w-[40px] h-[40px] flex items-center justify-center hover:bg-gray-100 transition-colors"
        aria-label="Close menu"
      >
        <span class="material-icons text-[#71717a] text-[28px]">close</span>
      </button>
    </div>

    <!-- Navigation Items -->
    <nav class="flex-1 px-[16px] py-[16px] space-y-0">
      <!-- Inicio (Active) -->
      <router-link
        @click="handleClose"
        to="/"
        class="flex gap-[16px] items-center px-[16px] py-[18px] rounded-[24px] text-[#575756] hover:bg-gray-50 transition-all duration-300 ease-in-out"
        active-class="!text-[#10CBDE] bg-[#10CBDE]/5"
      >
        <span class="material-icons text-[24px]">home</span>
        <span class="text-[14px] font-sub-title">Inicio</span>
      </router-link>

      <!-- Especialidades -->
      <router-link
        @click="handleClose"
        to="/especialidades"
        class="flex gap-[16px] items-center px-[16px] py-[18px] rounded-[24px] hover:bg-gray-50 transition-all duration-300 ease-in-out"
        active-class="!text-[#10CBDE] bg-[#10CBDE]/5"
      >
        <span class="material-icons text-[24px]">medical_services</span>
        <span class="text-[14px] font-sub-title">Especialidades</span>
      </router-link>

      <!-- Sucursal -->
      <router-link
        @click="handleClose"
        to="/sucursal"
        class="flex gap-[16px] items-center px-[16px] py-[18px] rounded-[24px] hover:bg-gray-50 transition-all duration-300 ease-in-out"
        active-class="!text-[#10CBDE] bg-[#10CBDE]/5"
      >
        <!--      <span class="material-icons text-[24px]">location_on</span> -->
        <img
          :src="locationIcon"
          alt="sucursales"
          class="material-icons w-[16px] h-[16px] object-contain"
        />

        <span class="text-[14px] font-sub-title">Centro de contacto</span>
      </router-link>

      <!-- Nuestros profesionales -->
      <router-link
        @click="handleClose"
        to="/nuestro-equipo"
        class="flex gap-[16px] items-center px-[16px] py-[18px] rounded-[24px] text-[#575756] hover:bg-gray-50 transition-all duration-300 ease-in-out"
        active-class="!text-[#10CBDE] bg-[#10CBDE]/5"
      >
        <span class="material-icons text-[24px]">group</span>
        <span class="text-[14px] font-sub-title">Nuestros profesionales</span>
      </router-link>
      <!-- Divider -->
      <div class="h-px bg-[#f4f4f5] my-6" />
    </nav>
  </aside>
</template>
<script setup>
/* import { watchEffect } from 'vue' */
const locationIcon = 'src/assets/icons/location_black.png'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['close'])
/* watchEffect(() => {
  // `foo` transformed to `props.foo` by the compiler
  console.log(props.isOpen, 'props')
}) */
//const logoIsoImage = 'src/assets/logos/Logo_Iso_v2.png'
const logoImage = 'src/assets/logos/Logo_v2.png'
/*
const menuItems = [
  {
    id: 'inicio',
    icon: 'home',
    label: 'Inicio',
    active: true,
  },
  {
    id: 'profesionales',
    icon: 'group',
    label: 'Nuestros profesionales',
    active: false,
  },
  {
    id: 'sucursal',
    icon: 'location_on',
    label: 'Sucursal',
    active: false,
  },
  {
    id: 'especialidades',
    icon: 'medical_services',
    label: 'Especialidades',
    active: false,
  },
] */

const handleClose = () => {
  emit('close')
}

const handleBackdropClick = () => {
  emit('close')
}
</script>

<style scoped>
/* Ensure Material Icons are loaded */
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');

.material-icons {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  font-size: inherit;
  display: inline-block;
  line-height: 1;
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
}
/* Animación suave para el fondo */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
