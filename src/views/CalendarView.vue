<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAvailableSlots } from '../services/calendar'
import MainFooter from '@/components/common/MainFooter.vue'

import { useStore } from 'vuex'
const store = useStore()

const route = useRoute()
const slotsInfo = ref([])
const loading = ref(false)
const error = ref(null)
const titleServices = ref(null)
const titleSpeciality = ref(null)
const calendarId = ref(null)

// Función principal que llama a la API
const fetchSchedule = async () => {
  const start = new Date()
  const end = new Date(new Date(start).setDate(start.getDate() + 30)) // Consultar una semana
  if (!calendarId.value || !start) return

  loading.value = true
  error.value = null

  try {
    const data = await getAvailableSlots(calendarId.value, start.getTime(), end.getTime())
    // GHL suele devolver los slots en un objeto con una llave específica
    slotsInfo.value = data
  } catch (err) {
    error.value = 'No se pudo cargar la agenda. Intenta de nuevo.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

watch(
  () => route.query,
  () => {
    fetchSchedule()
  },
  { deep: true },
)

// Carga inicial al montar el componente
onMounted(async () => {
  const services = store.getters.getServices

  titleServices.value = route.query.titleServices || services.titleServices
  titleSpeciality.value = route.query.titleSpeciality || services.titleSpeciality
  calendarId.value = route.query.serviceId || services.calendarId
  /*  console.log(services) */
  if (!services.calendarId || !services.titleSpeciality || !services.titleServices) {
    store.dispatch('selectService', {
      titleService: titleServices.value,
      titleSpeciality: titleSpeciality.value,
      calendarId: calendarId.value, // ID de tu GHL
    })
  }
  fetchSchedule()
  const element = document.getElementById(`start`)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start', // Evita que salte toda la página, solo mueve el contenedor
      inline: 'start', // Centra el elemento horizontalmente,}
      alignToTop: true,
    })
  }
})
const selectedDateId = ref(null)
const selectedTime = ref(null)
const dates = computed(() => {
  const months = [
    'ene',
    'feb',
    'mar',
    'abr',
    'may',
    'jun',
    'jul',
    'ago',
    'sep',
    'oct',
    'nov',
    'dic',
  ]
  const days = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB']

  return Object.keys(slotsInfo.value)
    .filter((e) => 'traceId' != e)
    .map((dateStr, index) => {
      if (index == 0) {
        selectedDateId.value = dateStr
      }
      const d = new Date(dateStr + 'T12:00:00') // Evitamos desfase de zona horaria
      return {
        id: dateStr,
        labelTop: days[d.getDay()],
        dayName: days[d.getDay()],
        day: d.getDate(),
        month: months[d.getMonth()],
      }
    })
})

const router = useRouter()

function goBack() {
  router.back()
}
/* function goToUserInfo() {
  if (!selectedTime.value) return
  const sd = selectedDate.value
  router.push({
    name: 'userInfo',
    query: { day: sd.day, month: sd.month, time: selectedTime.value },
  })
} */

// 3. Separación de slots (Mañana: 09:00 - 11:59 | Tarde: 12:00+)
const slotsParaElDia = computed(() => {
  const allSlots = slotsInfo.value[selectedDateId.value]?.slots || []

  const formatTime = (iso) => {
    const date = new Date(iso)
    return date.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', hour12: false })
  }

  return {
    morning: allSlots
      .filter((s) => {
        const hour = new Date(s).getHours()
        return hour >= 9 && hour < 12
      })
      .map(formatTime),
    afternoon: allSlots.filter((s) => new Date(s).getHours() >= 12).map(formatTime),
  }
})
function selectDate(id) {
  selectedDateId.value = id
}
function selectTime(t) {
  selectedTime.value = t
}

const confirmSlot = async () => {
  store.dispatch('selectDateTime', {
    date: selectedDateId.value, // "2026-02-09"
    time: selectedTime.value, // "09:30"
  })
}
</script>

<template>
  <div class="min-h-screen bg-[#fafafa] flex flex-col pb-[140px] relative w-screen" id="calendar">
    <MainFooter
      v-if="selectedDateId && selectedTime"
      @click="confirmSlot"
      title="Confirmar horario"
      iconBefore="event_available"
      link="/calendar/user"
    />

    <div class="p-6 space-y-4">
      <div class="gap-2 mt-10 mb-4 grid lg:grid-cols-1 sm:grid-cols-1">
        <div class="flex items-center">
          <button
            @click="goBack"
            class="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center mr-2"
          >
            <span class="material-icons text-[#8d8d8d]">chevron_left</span>
          </button>
          <h2 class="text-[24px] font-['Bayer_Sans'] text-[#10cbe0]">{{ titleSpeciality }}</h2>
        </div>

        <h2 class="lg:text-[56px] sm:text-[32px] text-[32px] font-['Bayer_Sans'] text-[#2c6dba]">
          {{ titleServices }}
        </h2>
      </div>

      <!-- Date pills carousel (horizontal scroll) -->
      <div class="flex gap-3 overflow-x-auto pb-4">
        <button
          v-for="d in dates"
          :key="d.id"
          @click="selectDate(d.id)"
          :class="selectedDateId === d.id ? 'bg-[#2c6dba] text-white' : 'bg-white text-[#333]'"
          class="min-w-[80px] flex-shrink-0 rounded-[14px] px-4 py-3 flex flex-col items-center gap-1 shadow-sm"
        >
          <div
            class="text-[10px] font-bold"
            :class="selectedDateId === d.id ? 'text-white ' : ' text-[#8d8d8d]'"
          >
            {{ d.labelTop }}
          </div>
          <div class="text-sm font-semibold">{{ d.day }}</div>
          <div
            class="text-[10px]"
            :class="selectedDateId === d.id ? 'text-white ' : ' text-[#8d8d8d]'"
          >
            {{ d.month }}
          </div>
        </button>
      </div>

      <!-- Arrows (small) -->
      <!--  <div class="flex justify-end gap-2">
        <button class="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
          <span class="material-icons text-[#8d8d8d]">chevron_left</span>
        </button>
        <button class="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
          <span class="material-icons text-[#8d8d8d]">chevron_right</span>
        </button>
      </div> -->

      <!-- Morning section -->
      <div class="mt-3">
        <div class="flex items-center gap-2 mb-3">
          <span class="material-icons text-[#10cbe0]">wb_sunny</span>
          <div class="font-bold text-[#333]">MAÑANA</div>
        </div>
        <div class="grid grid-cols-4 gap-3">
          <button
            v-for="t in slotsParaElDia.morning"
            :key="t"
            @click="selectTime(t)"
            :class="selectedTime === t ? 'bg-[#2c6dba] text-white' : 'bg-white text-[#333]'"
            class="py-3 rounded-[14px] shadow-sm font-medium"
          >
            {{ t }}
          </button>
        </div>
      </div>

      <!-- Afternoon section -->
      <div>
        <div class="flex items-center gap-2">
          <span class="material-icons text-[#2c6dba]">bedtime</span>
          <div class="font-bold text-[#333]">TARDE</div>
        </div>
        <div class="grid grid-cols-4 gap-3 mb-16">
          <button
            v-for="t in slotsParaElDia.afternoon"
            :key="t"
            @click="selectTime(t)"
            :class="selectedTime === t ? 'bg-[#2c6dba] text-white' : 'bg-white text-[#333]'"
            class="py-3 rounded-[14px] shadow-sm font-medium"
          >
            {{ t }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap');
.material-icons {
  font-family: 'Material Icons';
}
/* h2,
h1,
.font-['Bayer_Sans'] {
  font-family: 'Bayer_Sans', 'Open Sans', sans-serif;
} */
body,
p,
div {
  font-family: 'Open Sans', sans-serif;
}
</style>
