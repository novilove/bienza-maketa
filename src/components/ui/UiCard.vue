<template>
  <div
    :class="['bg-white content-stretch flex flex-col items-start relative', cardClasses]"
    :data-node-id="nodeIds[property1]"
  >
    <!-- Header with icon/action -->
    <div :class="['content-stretch flex items-start relative shrink-0', containerClasses]">
      <!-- Favorite/Location Icon -->
      <template v-if="isDefaultOrVariant6OrVariant2">
        <div
          class="bg-[rgba(0,207,225,0.1)] relative rounded-[60px] shrink-0 size-[74px]"
          :data-node-id="`node-${variantId}-header-icon`"
        >
          <div
            class="absolute border-[1.667px] border-[rgba(0,207,225,0.4)] border-solid left-[17px] rounded-[16664.898px] size-[40px] top-[17px]"
          >
            <div
              class="absolute flex flex-col justify-center leading-none left-[18.33px] not-italic size-[30px] text-[#00cfe1] text-[30px] text-center top-[18.33px]"
            >
              <span class="material-icons">favorite</span>
            </div>
          </div>
        </div>
      </template>

      <!-- Location/Services for other variants -->
      <template v-if="isFrame25OrVariant7OrVariant4OrVariant5">
        <div class="bg-[rgba(16,203,222,0.1)] relative rounded-[9999px] shrink-0 size-[40px]">
          <div
            class="absolute flex flex-col justify-center leading-none left-[20px] not-italic size-[24px] text-[#10cbde] text-[24px] text-center top-[20px]"
          >
            <span class="material-icons">location_on</span>
          </div>
        </div>

        <!-- Content -->
        <div
          :class="[
            'content-stretch flex flex-col items-start relative shrink-0',
            contentGapClasses,
          ]"
        >
          <!-- Title -->
          <div
            v-if="isFrame25OrVariant7"
            class="text-[20px] font-bold text-[#2c6dba] tracking-[1px] whitespace-nowrap"
          >
            {{ title }}
          </div>

          <!-- Body Text -->
          <div
            v-if="isFrame25OrVariant4OrVariant5"
            class="text-[14px] text-[#6b7280] tracking-[-0.56px] w-full whitespace-pre-wrap"
          >
            {{ bodyText }}
          </div>

          <!-- Schedule/Title section -->
          <div
            v-if="isVariant7OrVariant4OrVariant5"
            :class="['content-stretch flex relative shrink-0', scheduleClasses]"
          >
            <template v-if="isVariant7">
              <span class="material-icons text-[14px] text-[#8d8d8d]">event_available</span>
              <div class="text-[14px] text-[#6b7280] ml-2">{{ scheduleText }}</div>
            </template>

            <template v-if="isVariant4OrVariant5">
              <div class="text-[20px] font-bold text-[#2c6dba] tracking-[1px] whitespace-nowrap">
                {{ variant4Title }}
              </div>
              <div
                v-if="isVariant4"
                class="text-[20px] font-bold text-[#10cbe0] text-right ml-auto"
              >
                {{ price }}
              </div>
            </template>
          </div>

          <!-- Metadata (60 min, certified, etc) -->
          <div v-if="isVariant4OrVariant5" class="flex gap-2 text-[10px] text-[#618589] mt-2">
            <div class="flex items-center gap-1" v-if="isVariant4">
              <span class="material-icons text-[12px]">schedule</span>
              <span>60 Minutos</span>
            </div>
            <div class="flex items-center gap-1" v-if="isVariant4">
              <span class="material-icons text-[12px]">verified_user</span>
              <span>Certificado</span>
            </div>
          </div>

          <!-- For whom section (Variant5) -->
          <template v-if="isVariant5">
            <div class="text-[14px] text-[#10cbe0] font-semibold mt-2">Para quienes sufren :</div>
            <div
              v-for="(condition, idx) in conditions"
              :key="idx"
              class="flex items-start gap-2 text-[12px] text-[#8d8d8d] mt-1 w-full"
            >
              <span class="material-icons text-[12px] shrink-0">*</span>
              <span>{{ condition }}</span>
            </div>
          </template>
        </div>
      </template>

      <!-- Chevron for default -->
      <template v-if="isDefault">
        <div
          class="flex flex-col justify-center leading-none not-italic shrink-0 size-[24px] text-[#8d8d8d] text-[24px] text-center"
        >
          <span class="material-icons">chevron_right</span>
        </div>
      </template>

      <!-- Services button for variant6 -->
      <template v-if="isVariant6">
        <div class="flex gap-2 items-center rounded-[24px] shrink-0">
          <span class="font-bold text-[12px] text-[#2c6dba] whitespace-nowrap">Ver Servicios</span>
        </div>
      </template>
    </div>

    <!-- Bottom section for default/variant2 -->
    <template v-if="isDefaultOrVariant6OrVariant2">
      <div
        :class="[
          'content-stretch flex flex-col gap-[12px] items-start relative shrink-0',
          diagramClasses,
        ]"
      >
        <!-- Title + Subtitle -->
        <div v-if="isDefault" class="w-full">
          <div class="text-[20px] font-bold text-[#2c6dba] tracking-[1px]">{{ title }}</div>
          <div class="text-[14px] font-semibold text-[#575756]">{{ subtitle }}</div>
        </div>

        <!-- Body -->
        <div class="text-[14px] text-[#6b7280] tracking-[-0.56px] w-full whitespace-pre-wrap">
          {{ bodyText }}
        </div>

        <!-- Title for variant2 -->
        <div v-if="isVariant2" class="w-full">
          <div class="text-[20px] font-bold text-[#2c6dba] tracking-[1px]">{{ title }}</div>
        </div>
      </div>
    </template>

    <!-- Button at bottom -->
    <template v-if="isDefault">
      <Button property1="Variant5" />
    </template>

    <!-- CTA Button for Frame25/Variant5 -->
    <template v-if="isFrame25OrVariant5">
      <button
        class="bg-[#10cbe0] content-stretch flex gap-[10px] items-center justify-center leading-none not-italic px-[15px] py-[20px] relative rounded-[24px] shrink-0 text-center text-white w-full font-bold"
      >
        {{ ctaText }}
        <span class="material-icons text-[24px]">arrow_forward</span>
      </button>
    </template>

    <!-- Pricing section for Variant5 -->
    <template v-if="isVariant5">
      <div
        class="bg-[#fafafa] border border-[#f4f4f5] content-stretch flex flex-col items-center justify-center px-[24px] py-[8px] relative rounded-[16px] shrink-0 w-full text-[#10cbe0]"
      >
        <div class="flex items-center justify-between w-full py-2">
          <span class="text-[10px] font-semibold text-[#575756]">Primera sesión</span>
          <span class="text-[12px] font-bold">$45.000</span>
        </div>
        <div class="bg-[#f4f4f5] h-px w-full"></div>
        <div class="flex items-center justify-between w-full py-2">
          <span class="text-[14px] font-semibold text-[#575756]">Desde la 2da sesión</span>
          <span class="text-[20px] font-bold">$45.000</span>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Button from './UiButton.vue'

const props = defineProps({
  property1: {
    type: String,
    default: 'Default',
    validator: (v) =>
      ['Default', 'Variant2', 'Variant4', 'Variant5', 'Variant6', 'Variant7', 'Frame25'].includes(
        v,
      ),
  },
  title: {
    type: String,
    default: 'kinesiología',
  },
  subtitle: {
    type: String,
    default: 'Movement and recovery',
  },
  bodyText: {
    type: String,
    default:
      'Focus on restoring your physical function and mobility through movement. Focus on restoring your physical function and mobility through movement.',
  },
  scheduleText: {
    type: String,
    default: 'Viernes, 12 de febrero a las 17:00 hrs.',
  },
  variant4Title: {
    type: String,
    default: 'Kine',
  },
  price: {
    type: String,
    default: '$45.000',
  },
  ctaText: {
    type: String,
    default: 'Agendar tratamiento',
  },
})

const variantId = computed(() => {
  const map = {
    Default: '39_878',
    Variant2: '46_1080',
    Variant4: '52_3247',
    Variant5: '52_3301',
    Variant6: '52_3509',
    Variant7: '59_2581',
    Frame25: '47_2708',
  }
  return map[props.property1] || 'unknown'
})

const nodeIds = {
  Default: 'node-39_878',
  Variant2: 'node-46_1080',
  Variant4: 'node-52_3247',
  Variant5: 'node-52_3301',
  Variant6: 'node-52_3509',
  Variant7: 'node-59_2581',
  Frame25: 'node-47_2708',
}

const isDefault = computed(() => props.property1 === 'Default')
const isVariant2 = computed(() => props.property1 === 'Variant2')
const isVariant4 = computed(() => props.property1 === 'Variant4')
const isVariant5 = computed(() => props.property1 === 'Variant5')
const isVariant6 = computed(() => props.property1 === 'Variant6')
const isVariant7 = computed(() => props.property1 === 'Variant7')
const isFrame25 = computed(() => props.property1 === 'Frame25')

const isDefaultOrVariant6OrVariant2 = computed(
  () => isDefault.value || isVariant6.value || isVariant2.value,
)
const isVariant4OrVariant5 = computed(() => isVariant4.value || isVariant5.value)
const isFrame25OrVariant4OrVariant5 = computed(
  () => isFrame25.value || isVariant4.value || isVariant5.value,
)
const isFrame25OrVariant5 = computed(() => isFrame25.value || isVariant5.value)
const isFrame25OrVariant7 = computed(() => isFrame25.value || isVariant7.value)
const isVariant7OrVariant4OrVariant5 = computed(
  () => isVariant7.value || isVariant4.value || isVariant5.value,
)
const isFrame25OrVariant7OrVariant4OrVariant5 = computed(
  () => isFrame25.value || isVariant7.value || isVariant4.value || isVariant5.value,
)

const cardClasses = computed(() => {
  if (isVariant4OrVariant5.value) {
    return 'border-2 border-[rgba(141,141,141,0.5)] border-solid gap-[24px] px-[24px] py-[32px] rounded-[24px]'
  }
  if (isVariant7.value) {
    return 'px-[24px] py-[32px] rounded-[24px]'
  }
  if (isFrame25.value) {
    return 'gap-[24px] px-[24px] py-[32px] rounded-[24px]'
  }
  return 'gap-[24px] p-[24px] rounded-[32px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06)] w-[342px]'
})

const containerClasses = computed(() => {
  if (isVariant5.value) {
    return 'gap-[16px] pr-[56px] w-full'
  }
  if (isVariant4.value) {
    return 'gap-[16px] w-full'
  }
  if (isFrame25.value || isVariant7.value) {
    return 'gap-[16px]'
  }
  return 'justify-between w-full'
})

const contentGapClasses = computed(() => {
  if (isVariant5.value) {
    return 'gap-[12px]'
  }
  if (isVariant4.value) {
    return 'gap-[8px]'
  }
  return ''
})

const scheduleClasses = computed(() => {
  if (isVariant5.value) {
    return 'h-[40px] items-start w-full'
  }
  if (isVariant4.value || isVariant5.value) {
    return 'items-start w-full'
  }
  return 'items-center'
})

const diagramClasses = computed(() => {
  if (isVariant2.value) {
    return 'w-[294px]'
  }
  return 'w-full'
})

const conditions = computed(() => [
  'Trabajo sedentario / oficina',
  'Post tratamiento',
  'Personas activas',
])
</script>

<style scoped>
.material-icons {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  display: inline-block;
  line-height: 1;
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
}
</style>
