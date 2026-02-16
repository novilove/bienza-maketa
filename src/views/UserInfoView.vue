<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MainFooter from '@/components/common/MainFooter.vue'
import InputGroup from '@/components/ui/InputGroup.vue'
import { createUser, createBooking, createOpportunity } from '../services/calendar'
import PdfModal from '@/components/ui/PdfModal.vue'
import miPdf from '@/utils/terminos_bienza.pdf'
const showModal = ref(false)

import { useStore } from 'vuex'
const store = useStore()
const route = useRoute()
const router = useRouter()

import { formatBookingDate, pipelines } from '@/utils'
// Get query params from route
/* const service = route.query.service || 'MASOTERAPIA PROFUNDA'
const dateTime = route.query.dateTime || 'Viernes, 12 de febrero a las 17:00 hrs.'
 */

function goBack() {
  router.back()
}
// Form data (pre-filled with sample data matching Figma)
// En tu vista principal (Registro.vue)
// Vinculamos a variables locales antes de enviar a Vuex
const nombre = ref('')
const rut = ref('')
const email = ref('')
const telefono = ref('')
const sendCalendar = ref(false)
const validateFullName = (value) => {
  // 1. Eliminamos espacios sobrantes a los lados
  const trimmedValue = value.trim()

  // 2. Expresión regular que busca:
  // Al menos una letra + un espacio + al menos otra letra
  const hasSpaceBetween = /^[a-zA-ZÀ-ÿ\u00f1\u00d1]+(\s+[a-zA-ZÀ-ÿ\u00f1\u00d1]+)+$/

  return trimmedValue.length >= 3 && hasSpaceBetween.test(trimmedValue)
}
// --- Reglas de Validación ---
const rules = {
  name: (val) => validateFullName(val),
  email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
  phone: (val) => val.length >= 9,
  rut: (val) => {
    // Validación básica de longitud para RUT chileno
    return val.replace(/\./g, '').split('-')[0].length >= 7
  },
}

const date = computed(() => store.getters.getCalendar)
const service = computed(() => store.getters.getServices)
/* const userSelected = computed(() => store.getters.getUser) */

// 2. Observamos la propiedad computada
const dateTime = ref(date)
watch(
  date,
  (newValue, oldValue) => {
    console.log('El usuario cambió:', newValue)
    dateTime.value = newValue
  },
  { deep: true },
)
const serviceSelected = ref(service)
watch(
  service,
  (newValue, oldValue) => {
    console.log('El usuario cambió:', newValue)
    serviceSelected.value = newValue
  },
  { deep: true },
)

const acceptTerms = ref(false)
const isConfirmed = ref(false)

onMounted(async () => {
  const user = store.getters.getUser
  nombre.value = user.name
  rut.value = user.rut
  email.value = user.email
  telefono.value = user.phone
})

onBeforeUnmount(() => {
  if (!(nombre.value || !rut.value || !email.value) && !sendCalendar.value) return
  store.dispatch('updateUser', {
    name: nombre.value,
    email: email.value,
    phone: telefono.value,
    rut: rut.value,
  })
  createUser({
    locationId: import.meta.env.VITE_LOCATION_ID,
    name: `${nombre.value}`,
    email: `${email.value}`,
    gender: 'male',
    phone: `+56${telefono.value}`,
    city: 'Santiago',
    country: 'CL',
    postalCode: null,
    timezone: 'America/Santiago',
    dnd: false,
    dndSettings: {},
    inboundDndSettings: { all: { status: 'inactive', message: 'string' } },
    type: 'customer',
    tags: [],
    customFields: [
      { id: '5E34pcr32nk4BvbQYPfQ', field_value: `${rut.value}`, key: '{{ contact.rut }}' },
    ],
    source: 'WEB',
    dateOfBirth: null,
    companyName: null,
  }).then(async (response) => {
    store.dispatch('updateContactId', response)
    const serviceInfo = store.getters.getServices
    const findPipeline = pipelines.find((p) => p.name === serviceInfo.titleSpeciality)
    createOpportunity({
      locationId: import.meta.env.VITE_LOCATION_ID,
      contactId: response,
      status: 'open',
      pipelineStageId: findPipeline?.stage.id || '629aab8f-1f08-4ae0-a35a-466d31c37659',
      name: `${nombre.value}-${serviceInfo.titleService}`,
      pipelineId: findPipeline?.id || 'c0wTmQh19Wtpkc2DgTZE',
    })
  })
})
async function submitForm() {
  if (!nombre.value || !rut.value || !email.value || !telefono.value) {
    store.dispatch('notify', {
      message: 'Por favor completa todos los campos',
      type: 'error',
    })
    return
  }
  if (!acceptTerms.value) {
    store.dispatch('notify', {
      message: 'Debes aceptar los términos y política de privacidad',
      type: 'error',
    })
    return
  }

  // Show confirmation state with transition

  store.dispatch('updateUser', {
    name: nombre.value,
    email: email.value,
    phone: telefono.value,
    rut: rut.value,
  })
  createUser({
    locationId: import.meta.env.VITE_LOCATION_ID,
    name: `${nombre.value}`,
    email: `${email.value}`,
    gender: 'male',
    phone: `+56${telefono.value}`,
    city: 'Santiago',
    country: 'CL',
    postalCode: null,
    timezone: 'America/Santiago',
    dnd: false,
    dndSettings: {
      // para evitar enviar spam
    },
    inboundDndSettings: { all: { status: 'inactive', message: 'string' } },
    type: 'customer',
    tags: [],
    customFields: [
      { id: '5E34pcr32nk4BvbQYPfQ', field_value: `${rut.value}`, key: '{{ contact.rut }}' },
    ],
    source: 'WEB',
    dateOfBirth: null,
    companyName: null,
  }).then(async (response) => {
    const calendarInfo = store.getters.getCalendar
    const serviceInfo = store.getters.getServices
    store.dispatch('updateContactId', response)

    /* console.log(calendarInfo, serviceInfo) */
    await createBooking({
      title: serviceInfo.titleService,
      description: serviceInfo.titleSpeciality,
      appointmentStatus: 'new',
      calendarId: serviceInfo.calendarId,
      locationId: import.meta.env.VITE_LOCATION_ID,
      contactId: response,
      startTime: `${calendarInfo.date}T${calendarInfo.time}:00-03:00`,
    }).then((res) => {
      if (res.error) {
        store.dispatch('notify', {
          message: res.error,
          type: 'error',
        })
        setTimeout(() => {
          goBack()
        }, 2500)
      } else {
        store.dispatch('notify', {
          message: '¡Cita agendada!',
          type: 'success',
        })
        isConfirmed.value = true
      }
    })
    sendCalendar.value = true
  })

  // Navigate to confirmation after delay
  /* setTimeout(() => {
    router.push({ name: 'home' })
  }, 2500) */
}
</script>

<template>
  <div class="min-h-screen bg-[#fafafa] pb-[140px] relative w-screen">
    <MainFooter
      v-if="!isConfirmed"
      @click="submitForm"
      title="Confirmar"
      iconBefore="check"
      link="/calendar/user"
      class="z-[50] w-screen"
    />
    <MainFooter v-else @click="submitForm" title="Ir al inicio" iconBefore="home" />

    <!-- Hero section with appointment card -->
    <div class="relative bg-gradient-to-r from-[#0099b8] to-[#00cfe1] pt-16 pb-20"></div>

    <!-- Main form content -->
    <div class="max-w-md mx-auto px-6 -mt-20 relative z-10">
      <div class="max-w-md mx-auto mb-10">
        <div class="bg-white rounded-[24px] p-6 shadow-md">
          <div class="flex gap-4">
            <div
              class="w-10 h-10 rounded-full bg-[rgba(16,203,222,0.1)] flex items-center justify-center flex-shrink-0"
            >
              <span class="material-icons text-[#10cbe0] text-[24px]">location_on</span>
            </div>
            <div class="flex-1">
              <h2 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px]">
                {{ serviceSelected?.titleService }}
              </h2>
              <div class="flex items-center gap-1 mt-2">
                <span class="material-icons text-[#8d8d8d] text-[14px]">event_available</span>
                <span class="text-[14px] text-[#6b7280] font-['Loew']">{{
                  dateTime ? formatBookingDate(dateTime) : ''
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Transition between form and confirmation -->
      <transition name="form-confirm" mode="out-in">
        <!-- Form content -->
        <div v-if="!isConfirmed" class="space-y-6 mb-8" id="info-user">
          <div>
            <h3 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px] mb-6">
              Tus datos
            </h3>

            <InputGroup
              label="Nombre Completo"
              v-model="nombre"
              placeholder="Ej: Juan Pérez"
              icon="person"
              :rules="rules.name"
            />

            <InputGroup
              label="RUT"
              v-model="rut"
              placeholder="12.345.678-9"
              icon="badge"
              :rules="rules.rut"
            />

            <InputGroup
              label="Correo Electrónico"
              v-model="email"
              type="email"
              placeholder="correo@ejemplo.com"
              icon="mail"
              :rules="rules.email"
            />

            <InputGroup
              label="Teléfono"
              v-model="telefono"
              type="tel"
              placeholder="9 1234 5678"
              icon="smartphone"
              :rules="rules.phone"
            />
          </div>
        </div>

        <!-- Confirmation state (Figma node 133-3315) -->
        <div
          v-else
          class="flex flex-col gap-[32px] items-center justify-center py-[32px]"
          id="info-user"
        >
          <!-- Check circle icon with animation -->
          <div class="relative">
            <div
              class="bg-[rgba(16,203,224,0.1)] relative rounded-full shrink-0 size-[96px] flex items-center justify-center animate-bounce"
            >
              <div class="absolute bg-[rgba(16,203,224,0.05)] rounded-full size-[128px]" />
              <span class="material-icons text-[#10cbe0] text-[60px]">check_circle</span>
            </div>
          </div>

          <!-- Confirmation text -->
          <div class="flex flex-col gap-[4px] items-center justify-center w-full">
            <h2 class="text-[32px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1.6px] text-center">
              Cita Confirmada
            </h2>
            <p class="text-[14px] font-bold text-[#575756] text-center">
              Que tu bienestar sea habitual
            </p>
          </div>
        </div>
      </transition>

      <!-- Canales de contacto section (hidden when confirmed) -->
      <!--     <div v-if="!isConfirmed" class="mb-8">
        <h3 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px] mb-4">
          Canales de contacto
        </h3>
        <div class="flex gap-4">
          <div
            @click="isSelectedWhatsapp = !isSelectedWhatsapp"
            @mouseenter="isHoveredWhatsapp = true"
            @mouseleave="isHoveredWhatsapp = false"
            :class="[
              'rounded-[32px] flex flex-col cursor-pointer transition-all duration-300',
              isSelectedWhatsapp || isHoveredWhatsapp
                ? 'bg-white border-2 border-[#10cbe0] shadow-[0px_2px_4px_0px_#10cbe0] p-6 gap-6'
                : 'bg-white shadow-sm p-6 gap-2',
            ]"
            class="flex-1 bg-white rounded-[32px] py-8 shadow-sm flex flex-col items-center gap-3"
          >
            <div
              class="w-[43px] h-[43px] rounded-full bg-[rgba(0,207,225,0.1)] flex items-center justify-center"
            >
              <span class="material-icons text-[#10cbe0]">call</span>
            </div>
            <span class="text-sm font-bold text-[#575756]">Whatsapp</span>
          </div>
          <div
            @click="isSelectedMail = !isSelectedMail"
            @mouseenter="isHoveredMail = true"
            @mouseleave="isHoveredMail = false"
            :class="[
              'rounded-[32px] flex flex-col cursor-pointer transition-all duration-300',
              isSelectedMail || isHoveredMail
                ? 'bg-white border-2 border-[#10cbe0] shadow-[0px_2px_4px_0px_#10cbe0] p-6 gap-6'
                : 'bg-white shadow-sm p-6 gap-2',
            ]"
            class="flex-1 bg-white rounded-[32px] py-8 shadow-sm flex flex-col items-center gap-3"
          >
            <div
              class="w-[43px] h-[43px] rounded-full bg-[rgba(16,203,222,0.1)] flex items-center justify-center"
            >
              <span class="material-icons text-[#10cbde]">mail</span>
            </div>
            <span class="text-sm font-bold text-[#575756]">Correo</span>
          </div>
        </div>
      </div> -->

      <button
        v-if="!isConfirmed"
        @click="showModal = true"
        class="bg-[#10CBDE] flex items-center gap-3 w-full px-5 py-4 mb-6 rounded-[24px] text-white font-bold shadow-lg hover:scale-105 transition-transform mx-auto"
      >
        <span class="material-icons">picture_as_pdf</span>
        Ver términos y condiciones
      </button>

      <!-- Terms & Privacy (hidden when confirmed) -->
      <div v-if="!isConfirmed" class="flex gap-3 mb-8">
        <input
          v-model="acceptTerms"
          type="checkbox"
          id="terms"
          class="w-5 h-5 flex-shrink-0 mt-1"
        />
        <div>
          <label for="terms" class="block text-sm font-bold text-[#575756]"
            >Acepto los términos y política de privacidad</label
          >
          <p class="text-sm text-[#6b7280] font-['Loew'] mt-1">
            Recibirás actualizaciones sobre tus citas y planes de bienestar.
          </p>
        </div>
      </div>
    </div>
    <PdfModal
      :isOpen="showModal"
      :pdfUrl="miPdf"
      title="Consentimiento Informado"
      @close="showModal = false"
    />
    <!-- Fixed footer button -->
    <!--  <div
      class="fixed bottom-0 left-0 right-0 bg-[rgba(255,255,255,0.9)] backdrop-blur-sm border-t border-[#f3f4f6] px-6 py-6"
    >
      <div class="max-w-md mx-auto">
        <button
          v-if="!isConfirmed"
          @click="submitForm"
          class="w-full bg-[#10cbe0] text-white py-4 rounded-[24px] font-bold flex items-center justify-center gap-2 hover:bg-[#00b8d4] transition-colors"
        >
          Confirmar
          <span class="material-icons">arrow_forward</span>
        </button>
      </div>
    </div> -->
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap');

.material-icons {
  font-family: 'Material Icons';
}

input,
p,
div {
  font-family: 'Open Sans', sans-serif;
}

/* Transition animations for form to confirmation */
.form-confirm-enter-active,
.form-confirm-leave-active {
  transition: all 0.5s ease;
}

.form-confirm-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.form-confirm-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

.form-confirm-enter-to,
.form-confirm-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Bounce animation for check circle */
@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce {
  animation: bounce 2s infinite;
}
</style>
