<template>
  <div
    class="bg-white border-2 border-[rgba(141,141,141,0.5)] rounded-[24px] p-[24px] flex flex-col gap-[24px] m-2 !h-75 justify-between"
  >
    <div class="flex items-start gap-4 mb-3">
      <div
        class="w-[40px] h-[40px] rounded-full bg-[rgba(16,203,222,0.08)] flex items-center justify-center flex-shrink-0"
      >
        <!--       <span class="material-icons text-[#10cbde] text-[24px]">{{
          service.icon || 'location_on'
        }}</span> -->
        <img
          :src="`src/assets/icons/${service.icon}`"
          :alt="title"
          class="w-[24px] h-[24px] object-contain transition-all duration-300"
        />
      </div>
      <div class="flex-1">
        <h3 class="text-[24px] font-title text-[#2c6dba] tracking-[1px] leading-[36px]">
          {{ service.title }}
        </h3>
        <div class="flex items-center gap-[4px] mt-2">
          <span class="material-icons text-[#575756] !text-[16px]">schedule</span>
          <span class="text-[12px] font-bold text-[#575756]">{{ service.duration }}</span>
        </div>
      </div>
    </div>

    <div class="text-[14px] text-[#8d8d8d] font-['Loew'] leading-[20px]">
      {{ service.description }}
    </div>

    <div v-if="service.for && service.for.length" class="py-3">
      <div class="text-[14px] text-[#10cbe0] font-bold mb-2">{{ service.status }}:</div>
      <ul class="text-[12px] text-[#8d8d8d] space-y-1 list-none pl-0">
        <li v-for="(it, idx) in service.for" :key="idx" class="flex items-start gap-2">
          <!--  <span class="material-icons text-[#8d8d8d] text-[12px] mt-1">*</span> -->
          <span class="text-[12px]">*</span>
          <span class="leading-[15px]">{{ it }}</span>
        </li>
      </ul>
    </div>
    <div class="bg-[#fafafa] border border-[#f4f4f5] rounded-[16px] divide-y divide-[#f4f4f5]">
      <div
        v-for="(price, idx) in service.pricing"
        :key="idx"
        class="flex items-center justify-between px-[24px] py-[8px]"
      >
        <span
          :class="idx === 0 && service.pricing.length > 1 ? 'text-[10px]' : 'text-[14px]'"
          class="font-medium text-[#575756]"
        >
          {{ price.label }}
        </span>
        <span
          class="text-[12px] text-[#10cbe0] font-['Bayer_Sans'] tracking-[0.6px] text-right"
          :class="idx === 0 && service.pricing.length > 1 ? 'text-[12px]' : 'text-[20px]'"
        >
          {{ price.price }}
        </span>
      </div>
    </div>
    <!--  <div
      class="mt-2 bg-[#fafafa] border border-[#f4f4f5] rounded-[12px] p-3 flex items-center justify-between"
    >
      <div class="text-[12px] text-[#575756]">{{ service.sessionLabel || 'Sesión' }}</div>
      <div class="text-[20px] text-[#10cbe0] font-['Bayer_Sans']">{{ service.price }}</div>
    </div> -->

    <button
      @click="goToBook(service.title, title, service.serviceId)"
      class="w-full bg-[#10cbe0] text-white py-3 rounded-[16px] font-bold flex items-center justify-center gap-2"
    >
      <span>Agendar tratamiento</span>
      <span class="material-icons">arrow_forward</span>
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const store = useStore()
const router = useRouter()

defineProps({
  service: { type: Object, required: true },
  title: { type: String, required: true },
})

async function goToBook(titleServices, titleSpeciality, serviceId) {
  store.dispatch('selectService', {
    titleService: titleServices,
    titleSpeciality: titleSpeciality,
    calendarId: serviceId, // ID de tu GHL
  })
  console.log(titleServices, titleSpeciality, serviceId)
  router.push({ name: 'calendar', query: { titleServices, serviceId, titleSpeciality } })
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
