<script setup>
import { useRouter } from 'vue-router'
import PillarCard from '../components/home/PillarCard.vue'

const router = useRouter()

const especialidades = [
  {
    id: 1,
    title: 'Quiropraxia',
    description:
      'Ajustes precisos y terapia manual para mejorar la movilidad, aliviar el dolor y recuperar el equilibrio corporal con evaluación clínica y cuidado humano.',
    icon: 'quiro.png',
    key: 'quiropraxia',
  },
  {
    id: 2,
    title: 'Kinesiología',
    description:
      'Movimiento guiado y consciente para recuperar funcionalidad y moverte con confianza, acompañado por criterio profesional y cuidado humano.',
    icon: 'kine.png',
    key: 'kinesiologia',
  },
  {
    id: 3,
    title: 'Masoterapia',
    description:
      'Terapias manuales para liberar tensión, favorecer la recuperación física y promover bienestar corporal de forma consciente.',
    icon: 'maso.png',
    key: 'masoterapia',
  },
  {
    id: 4,
    title: 'Recovery',
    description:
      'Diseñados para cuerpos con alta exigencia física. Combinan terapias manuales y tecnología clínica para acelerar la recuperación muscular',
    icon: 'recovery.png',
    key: 'recovery',
  },
]

function goToBook(key) {
  router.push({ name: 'services', query: { key: key } })
}
</script>

<template>
  <div class="min-h-screen bg-[#fafafa] flex flex-col pb-[140px] px-6">
    <!-- Main content -->
    <div class="max-w-4xl mx-auto py-8">
      <!-- Title section -->
      <div class="mb-6">
        <!-- <div class="mb-6 items-center text-center"> -->
        <h1 class="text-[20px] font-title text-[#2c6dba] tracking-[1px]">
          ¿Que terapia necesitas?
        </h1>
        <p class="text-[14px] text-[#6b7280] font-body leading-[20px] tracking-[-0.56px] mt-2">
          Elige el tipo de atención que mejor se adapte a ti.
        </p>
      </div>

      <!-- Specialty cards -->
      <div class="grid lg:grid-cols-2 sm:grid-cols-1 gap-4">
        <!--         <div
          v-for="esp in especialidades"
          :key="esp.id"
          class="bg-white rounded-[32px] p-6 shadow-sm flex flex-col gap-6"
        > -->

        <PillarCard
          @click="goToBook(esp.key)"
          v-for="esp in especialidades"
          :key="esp.id"
          :title="esp.title"
          :body="esp.description"
          :icon="esp.icon"
        />
        <!--  <div class="flex items-start justify-between">
            <div
              class="w-[74px] h-[74px] rounded-full bg-[rgba(0,207,225,0.1)] flex items-center justify-center"
            >
              <div
                class="w-[40px] h-[40px] rounded-full border-[1.667px] border-[rgba(0,207,225,0.4)] flex items-center justify-center"
              >
                <span class="material-icons text-[#00cfe1] text-[30px]">{{ esp.icon }}</span>
              </div>
            </div>
            <span class="material-icons text-[#8d8d8d]">chevron_right</span>
          </div>

          <div class="space-y-2">
            <h3 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px]">
              {{ esp.title }}
            </h3>
            <p class="text-[14px] text-[#6b7280] font-['Loew'] leading-[20px] tracking-[-0.56px]">
              {{ esp.description }}
            </p>
          </div> -->
        <!--    </div> -->
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
/* @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap'); */
.material-icons {
  font-family: 'Material Icons';
}
/* h1, h3, .font-['Bayer_Sans'] { font-family: 'Bayer_Sans', 'Open Sans', sans-serif; } */
p,
div {
  font-family: 'Open Sans', sans-serif;
}
</style>
