<template>
  <div class="min-h-screen bg-[#EFEFEF] font-sans text-[#4B4442] overflow-x-hidden z-1 pb-36">
    <MainFooter title="Agendar ahora" iconBefore="event_available" link="especialidades" />

    <HomeHero />
    <PromoCarousel />
    <Philosophy />
    <PillarsSection />

    <!--     <footer class="relative z-0 py-6 border-t border-white/10 bg-[#8d8d8d] backdrop-blur-sm mb-24">
      <div
        class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-4"
      >
        <p class="text-white text-xs tracking-wider">Kinesiología · Quiropraxia</p>
        <p class="text-white text-xs tracking-wider">Masoterapia · Recovery</p>
        <p class="text-white text-xs tracking-wider">© 2026. Todos los derechos reservados.</p>
        <div class="flex gap-3 items-center mt-auto">
          <button
            @click="handleAgenda(service.service)"
            class="flex-1 bg-[#827571] hover:bg-[#6d625f] text-white py-3 px-4 rounded-full font-semibold uppercase text-sm tracking-wide transition-colors"
          >
            Agenda
          </button>
          <button
            @click="handleWhatsApp(service.whatsappNumber, service.service)"
            class="bg-[#827571] hover:bg-[#6d625f] text-white p-3 rounded-full transition-colors"
            aria-label="Contactar por WhatsApp"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer> -->
  </div>
</template>
<script setup>
import MainFooter from '@/components/common/MainFooter.vue'
import { ref, onMounted, onUnmounted } from 'vue'

import HomeHero from '@/components/home/HomeHero.vue'
import PromoCarousel from '@/components/home/PromoCarousel.vue'
import Philosophy from '@/components/home/HomePhilosophy.vue'
import PillarsSection from '@/components/home/PillarsSection.vue'

// Autoplay opcional
let timer
onMounted(() => {
  timer = setInterval(nextSlide, 5000)
})
onUnmounted(() => {
  clearInterval(timer)
})

const mainService = ref([
  {
    title: 'Plan Full Rehabilitación',
    price: 'Kinesiología · Quiropraxia · Masoterapia',
    description_firts_part:
      'Un tratamiento integral diseñado para abordar el cuerpo como un sistema completo. Este plan combina técnicas kinesiólogas, quiroprácticas y de liberación muscular para reducir el dolor, mejorar la movilidad y restablecer el equilibrio corporal, acompañando el proceso de recuperación de manera consciente, progresiva y personalizada.',
    description_second_part:
      'Ideal para personas que buscan una rehabilitación profunda, guiada por profesionales y centrada tanto en el cuerpo como en la experiencia de bienestar.',
    videoName: 'Fullrehabilitacion',
  },
  {
    title: 'Only Kine',
    price: 'Evaluación · Movimiento · Recuperación',
    description_firts_part:
      'Una sesión orientada a comprender el origen del dolor o la limitación, trabajar la funcionalidad y acompañar el proceso de recuperación con criterios clínicos claros y humanos.',
    description_second_part:
      'En Bienza, la kinesiología no es solo tratamiento: es educación corporal, acompañamiento y progreso sostenido',
    videoName: 'Only Kine',
  },
  {
    title: 'Only Quiro',
    price: 'Evaluación · Movimiento · Recuperación',
    description_firts_part:
      'Una sesión orientada a comprender el origen del dolor o la limitación, trabajar la funcionalidad y acompañar el proceso de recuperación con criterios clínicos claros y humanos.',
    description_second_part:
      'En Bienza, la kinesiología no es solo tratamiento: es educación corporal, acompañamiento y progreso sostenido.',
    videoName: 'Only Quiro',
  },
  {
    title: 'Masoterapia Terapéutica',
    price: 'Descarga · Relajación · Recuperación muscular',
    description_firts_part:
      'Una sesión destinada a liberar tensiones musculares, favorecer la circulación y reducir el estrés físico acumulado.',
    description_second_part:
      'La masoterapia en Bienza es un espacio de pausa consciente, donde el cuerpo se relaja, se escucha y comienza a recuperar su equilibrio natural.',
    videoName: 'masaje de relajacion ',
  },
  {
    title: 'Planes de Sesiones (3 o más sesiones)',
    price: 'Continuidad · Progreso · Acompañamiento',
    description_firts_part:
      'Pensados para quienes entienden que el bienestar es un proceso. Estos planes permiten dar continuidad al tratamiento, asegurar avances reales y construir una recuperación sostenible en el tiempo, con acompañamiento profesional constante.',
    description_second_part: 'Porque sanar no es un evento aislado, es un camino.',
    videoName: 'Planes de tres sesiones ',
  },
])

const currentSlide = ref(0)
const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % mainService.value.length
}

// const prevSlide = () => {
//   currentSlide.value =
//     (currentSlide.value - 1 + mainService.value.length) % mainService.value.length
// }
// const handleWhatsApp = (phoneNumber, serviceTitle) => {
//   const message = encodeURIComponent(`Hola, estoy interesado en el servicio: ${serviceTitle}`)
//   window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
// }
</script>

<style>
.rounded-full {
  border-radius: 9999px;
}
</style>
