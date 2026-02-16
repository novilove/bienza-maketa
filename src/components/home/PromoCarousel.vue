<template>
  <section class="px-6">
    <div class="max-w-4xl mx-auto overflow-hidden">
      <div
        ref="scrollContainer"
        @mouseenter="stopAutoScroll"
        @mouseleave="startAutoScroll"
        @scroll="handleManualScroll"
        class="flex gap-4 overflow-x-auto py-4 scroll-smooth no-scrollbar touch-pan-x snap-x snap-mandatory scroll-px-[10%] px-[10%]"
      >
        <PromoCard
          v-for="(card, idx) in cards"
          :key="idx"
          :image="card.image"
          :title="card.title"
          :subtitle="card.subtitle"
          :badge="card.badge"
          :ctaText="card.ctaText"
          :ctaColor="card.ctaColor"
          class="min-w-[85%] sm:min-w-[45%] lg:min-w-[50%] h-[350px] flex-shrink-0 snap-center"
        />
      </div>
    </div>

    <div class="mt-3 mb-6 flex items-center justify-center gap-2 w-full">
      <button
        v-for="(n, idx) in cards.length"
        :key="idx"
        @click="scrollToIndex(idx)"
        class="h-1.5 rounded-full transition-all duration-500 cursor-pointer"
        :class="[idx === current ? 'bg-[#10cbe0] w-12' : 'bg-[#d4d4d8] w-8 hover:bg-gray-400']"
        :aria-label="'Ir a slide ' + (idx + 1)"
      />
    </div>
  </section>
</template>

<script setup>
import PromoCard from './PromoCard.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const cards = [
  {
    image: 'src/assets/images/equipo.png',
    title: 'ALIVIO DEL DOLOR',
    subtitle: 'Aliviar el dolor musculoesquelético y mejorar la movilidad articular en la columna',
    badge: 'Quiropraxia',
    ctaText:
      'calendar?titleServices=ALIVIO+DEL+DOLOR&serviceId=p3tmAaYdTrx4hXuFKIRd&titleSpeciality=Quiropraxia',
    ctaColor: '#10cbe0',
  },
  {
    image: 'src/assets/images/offer_2.png',
    title: 'TRATAMIENTO CLÍNICO',
    subtitle: 'Rehabilitación de lesiones y patologías musculoesqueléticas diagnosticadas',
    badge: 'Kinesiologia',
    ctaText:
      'calendar?titleServices=TRATAMIENTO+CL%C3%8DNICO&serviceId=v1UeNEpGgwwfnFcWmo3j&titleSpeciality=Kinesiologia',
    ctaColor: '#2c6dba',
  },
  {
    image: 'src/assets/images/offer_3.jpeg',
    title: 'MASOTERAPIA DE DESCARGA',
    subtitle: 'Liberar la tensión muscular general, disminuir la sensación de cuerpo cargado',
    badge: 'Masoterapia',
    ctaText:
      'calendar?titleServices=MASOTERAPIA+DE+DESCARGA&serviceId=eglTHdKtXX5xMDqpDt8L&titleSpeciality=Masoterapia',
    ctaColor: '#575756',
  },
  {
    image: 'src/assets/images/offer_1.png',
    title: 'RECOVERY PLATINUM',
    subtitle: 'Favorecer una descarga muscular efectiva y una recuperación corporal más rápida',
    badge: 'Recovery',
    ctaText:
      'calendar?titleServices=RECOVERY+PLATINUM&serviceId=4gxPc5MNMaGDOYoU37I6&titleSpeciality=Recovery',
    ctaColor: '#10cbe0',
  },
]

const current = ref(0)
const scrollContainer = ref(null)
let interval = null

// --- Lógica de Navegación ---

// Mover el carrusel a un índice específico (al hacer clic en las barras)
/* const scrollToIndex = (index) => {
  if (!scrollContainer.value) return

  const container = scrollContainer.value
  const cardWidth = container.firstElementChild.offsetWidth + 16 // Ancho + Gap

  container.scrollTo({
    left: cardWidth * index,
    behavior: 'smooth',
  })
  current.value = index
} */
const scrollToIndex = (index) => {
  if (!scrollContainer.value) return

  const container = scrollContainer.value
  const card = container.children[index] // Obtenemos la tarjeta específica

  if (card) {
    // Calculamos la posición para que el CENTRO de la tarjeta
    // coincida con el CENTRO del contenedor
    const cardOffset = card.offsetLeft
    const cardWidth = card.offsetWidth
    const containerWidth = container.offsetWidth

    const scrollTo = cardOffset - containerWidth / 2 + cardWidth / 2

    container.scrollTo({
      left: scrollTo,
      behavior: 'smooth',
    })

    current.value = index
  }
}

// Detectar en qué tarjeta está el usuario (al scrollear manualmente)
const handleManualScroll = () => {
  if (!scrollContainer.value) return

  const container = scrollContainer.value
  const cardWidth = container.firstElementChild.offsetWidth + 16

  // Calculamos el índice basado en la posición del scroll
  const newIndex = Math.round(container.scrollLeft / cardWidth)

  if (current.value !== newIndex) {
    current.value = newIndex
  }
}

// --- Lógica de Auto-Scroll ---

const stopAutoScroll = () => {
  if (interval) clearInterval(interval)
}

const startAutoScroll = () => {
  stopAutoScroll()
  interval = setInterval(() => {
    let nextIndex = current.value + 1

    // Si llegamos al final, volvemos al principio
    if (nextIndex >= cards.length) {
      nextIndex = 0
    }

    scrollToIndex(nextIndex)
  }, 5000)
}

onMounted(() => {
  startAutoScroll()
})

onUnmounted(() => {
  stopAutoScroll()
})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Mejora la fluidez del scroll en móviles */
.snap-x {
  scroll-snap-type: x mandatory;
}
.snap-center {
  scroll-snap-align: center;
}
</style>
