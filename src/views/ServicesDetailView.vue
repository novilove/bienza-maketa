<script setup>
import SpecialtyDetail from '../components/specialties/SpecialtyDetail.vue'
/* import ServiceCard from '../components/specialties/ServiceCard.vue' */

import { ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { services } from '@/utils'
const router = useRouter()

function goBack() {
  router.back()
}
const route = useRoute()

const showDetail = ref(true)
/* function handleBook(service) {
  // simple handler — navigate or emit as needed
  alert('Reservar: ' + service.title)
} */
const capitalize = (text) => {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

/* function goToBooking(pkg) {
  router.push({ name: 'booking', query: { serviceId: pkg.id } })
} */

const scrollToSelected = async (id) => {
  // Esperamos a que Vue actualice el DOM
  await nextTick()

  const element = document.getElementById(`${capitalize(id)}`)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest', // Evita que salte toda la página, solo mueve el contenedor
      inline: 'center', // Centra el elemento horizontalmente
    })
  }
}

watch(
  () => route.query.key,
  (newId) => {
    if (newId) {
      scrollToSelected(newId)
    }
  },
  { immediate: true }, // Se ejecuta también al cargar la página
)
</script>

<template>
  <!--  <div class="overflow-hidden whitespace-nowrap bg-gray-50 py-4 border-y border-gray-100"> -->
  <!--   <div v-for="n in 30" :key="n" class="flex items-center"> -->
  <div
    class="min-h-screen bg-[#fafafa] flex flex-col px-6 hover:[animation-play-state:paused] relative"
  >
    <!-- animate-infinite-scroll -->
    <!-- Page Title Section -->
    <!-- <div class="flex gap-[44px] items-center justify-center px-[24px] py-[40px] bg-white">
      <div class="flex items-center justify-center rotate-180">
        <span class="material-icons text-[#8d8d8d] text-[24px]">chevron_right</span>
      </div>
      <h1 class="text-[40px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[2px]">Kinesiología</h1>
    </div> -->

    <!-- Main Content -->
    <div class="relative">
      <SpecialtyDetail
        v-for="name in Object.keys(services)"
        :key="name"
        :id="`${name}`"
        :title="name"
        :services="services[name]"
      >
        <!--   @book="handleBook"-->
      </SpecialtyDetail>
    </div>

    <!-- Active Kinesiotherapy Section -->
    <!--  <div
      class="relative py-[40px] bg-gradient-to-b from-[#2c6dba] via-[#2c6dba] to-transparent mt-[24px]"
    >
      <div
        class="flex flex-col gap-[24px] items-center justify-center px-[24px] py-[40px] text-center"
      >
        <h2 class="text-[40px] font-['Bayer_Sans'] text-white tracking-[2px] leading-[36px]">
          Kinesiología<br />Activa
        </h2>
        <div class="bg-[#2c6dba] h-[3px] w-[80px]" />
        <p class="text-[14px] text-white font-['Loew'] leading-[17.5px] tracking-[-0.4px]">
          Los Planes Activos de Kinesiología Bienza funcionan bajo una modalidad de membresía
          mensual, con hasta 12 sesiones, desarrolladas a través de un circuito terapéutico de seis
          estaciones que trabajan movilidad, fuerza, estabilidad, capacidad cardiovascular y
          recuperación. Cada sesión dura 30 minutos y se realiza en formato grupal reducido de
          máximo seis pacientes, con acompañamiento y supervisión profesional permanente.
        </p>

        <div class="grid grid-cols-2 gap-[16px] w-full mt-[16px]">
          <button
            v-for="modality in activeModalities"
            :key="modality"
            class="bg-[rgba(255,255,255,0.35)] rounded-[32px] py-[32px] px-[16px] flex flex-col items-center gap-[12px] hover:bg-[rgba(255,255,255,0.45)] transition-colors"
          >
            <div class="w-[43px] h-[43px] rounded-full bg-white flex items-center justify-center">
              <span class="material-icons text-[#10cbde] text-[18px]">mail</span>
            </div>
            <span class="text-[14px] font-bold text-white text-center">{{ modality }}</span>
          </button>
        </div>
      </div>
      <div class="grid lg:grid-cols-2 sm:grid-cols-1 px-4 py-6">
        <ServiceCard v-for="(s, i) in servicePackages" :key="i" :service="s" @book="onBook" />
      </div>
    </div> -->
  </div>
  <!--     </div>
  </div> -->
</template>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap');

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
</style>
