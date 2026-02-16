<script setup>
import { ref } from 'vue'

import MainFooter from '@/components/common/MainFooter.vue'

const locationData = {
  name: 'Edificio PAMPLONA',
  address: 'Av. Providencia 1208, Oficina 410',
  city: 'Providencia, Santiago, Región metropolitana',
  image: 'src/assets/images/edificio_pamplona.png',
  mapsUrl: 'https://maps.app.goo.gl/XNZqh2tsBsX5krSB7',
}

const schedules = [
  { day: 'Lunes a Viernes', time: '09:00 - 20:00' },
  { day: 'Sábados', time: '09:00 - 16:00' },
  { day: 'Domingos', time: 'Cerrado' },
]

const contactChannels = [
  { icon: 'call', label: 'Llamar', action: 'phone' },
  { icon: 'mail', label: 'Correo', action: 'email' },
]
</script>

<template>
  <div class="min-h-screen bg-[#fafafa] flex flex-col">
    <MainFooter title="Agendar ahora" iconBefore="event_available" link="especialidades" />

    <!-- Main Content -->
    <div class="pb-[120px] grid lg:grid-cols-2 sm:grid-cols-1 mt-4">
      <!-- Building Image Section -->
      <div class="relative !h-25 overflow-hidden justify-center flex row w-50">
        <div class="bg-white rounded-[24px] p-[24px] shadow-lg flex flex-col gap-[12px]">
          <img
            :src="locationData.image"
            alt="Building"
            class="w-50 !h-[600px] object-fill rounded-[24px]"
          />
        </div>
        <!-- Location Card -->
        <!--  <div class="absolute bottom-5 left-0 right-0 px-[24px] w-50"> -->
        <div class="absolute bottom-0 left-0 right-0 px-[24px]">
          <div class="bg-white rounded-[24px] p-[24px] shadow-lg flex flex-col gap-[24px]">
            <!-- Location Info -->
            <div class="flex gap-[16px]">
              <!-- Location Icon -->
              <div
                class="flex-shrink-0 w-[40px] h-[40px] rounded-full bg-[rgba(16,203,222,0.1)] flex items-center justify-center"
              >
                <span class="material-icons text-[#10cbde] text-[24px]">location_on</span>
              </div>

              <!-- Address Text -->
              <div class="flex-1">
                <h3 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px]">
                  {{ locationData.name }}
                </h3>
                <p
                  class="text-[12px] text-[#6b7280] font-['Loew'] leading-[20px] tracking-[-0.48px] mt-1"
                >
                  {{ locationData.address }}<br />{{ locationData.city }}
                </p>
              </div>
            </div>

            <!-- Google Maps Button -->
            <a
              :href="locationData.mapsUrl"
              target="_blank"
              class="bg-[#10cbe0] text-white rounded-[24px] px-[15px] py-[20px] flex items-center justify-center gap-[10px] font-bold text-[16px] hover:bg-[#0aafca] transition-colors"
            >
              <span class="material-icons text-[20px]">directions</span>
              Ir con Google Maps
            </a>
          </div>
        </div>
      </div>

      <!-- Spacing after image -->
      <!-- <div class="h-[80px]" /> -->

      <!-- Operating Hours Section -->
      <div class="px-[24px] py-[40px] w-50">
        <div class="flex gap-[8px] items-center mb-[24px]">
          <span class="material-icons text-[#2c6dba] text-[41px]">schedule</span>
          <h2 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px]">
            Horarios de atención
          </h2>
        </div>

        <!-- Schedule Table -->
        <div class="bg-white/90 border border-[#f4f4f5] rounded-[16px] overflow-hidden">
          <div
            v-for="(schedule, index) in schedules"
            :key="index"
            class="flex items-center justify-between px-[24px] py-[24px]"
          >
            <span
              v-if="index > 0"
              class="absolute right-[24px] h-px w-50 bg-[#f4f4f5] -mt-[24px]"
            />
            <span class="text-[14px] font-medium text-[#52525b]">{{ schedule.day }}</span>
            <span class="text-[14px] text-[#6b7280] font-['Loew'] tracking-[-0.56px]">{{
              schedule.time
            }}</span>
          </div>
        </div>
        <div class="py-[40px]">
          <h2 class="text-[20px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1px] mb-[24px]">
            Canales de contacto
          </h2>

          <!-- Contact Buttons -->
          <div class="flex gap-[32px]">
            <button
              v-for="channel in contactChannels"
              :key="channel.action"
              class="flex-1 bg-white rounded-[32px] py-[32px] px-[24px] flex flex-col items-center gap-[12px] shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                class="w-[43px] h-[43px] rounded-full bg-[rgba(16,203,222,0.1)] flex items-center justify-center"
              >
                <span class="material-icons text-[#10cbde] text-[24px]">{{ channel.icon }}</span>
              </div>
              <span class="text-[14px] font-bold text-[#575756]">{{ channel.label }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Contact Channels Section -->
    </div>
  </div>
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
