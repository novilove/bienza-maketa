<template>
  <div
    :class="[
      'flex items-center justify-center gap-[10px] rounded-[24px] px-[15px] py-[20px] leading-none not-italic text-center w-full',
      buttonClasses,
    ]"
    :data-node-id="`38_${nodeIds[property1]}`"
  >
    <div v-if="showIcon" :class="['flex flex-col justify-center shrink-0 text-[24px]']">
      <span v-if="!isVariant5And9" class="material-icons">{{ icon }}</span>
      <span v-else class="font-bold text-[12px] text-[#2c6dba]">{{ textLabel }}</span>
    </div>
    <div v-if="showText" :class="['flex flex-col justify-center shrink-0', textClasses]">
      <span>{{ text }}</span>
    </div>
    <div v-if="isVariant5And9" class="bg-[#2c6dba] h-px shrink-0 w-[32px]"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  property1: {
    type: String,
    default: 'Default',
    validator: (v) =>
      [
        'Default',
        'Variant2',
        'Variant3',
        'Variant4',
        'Variant5',
        'Variant6',
        'Variant7',
        'Variant9',
        'Cards',
      ].includes(v),
  },
  property2: {
    type: String,
    default: '',
  },
})

const nodeIds = {
  Default: '752',
  Variant2: '771',
  Variant3: '775',
  Variant4: '783',
  Variant5: '787',
  Variant6: '795',
  Variant7: '2006',
  Variant9: '3534',
  Cards: '2803',
}

const isVariant5And9 = computed(
  () => props.property1 === 'Variant5' || props.property1 === 'Variant9',
)
const isVariant5Or9 = computed(
  () => props.property1 === 'Variant5' || props.property1 === 'Variant9',
)
const isVariant7 = computed(() => props.property1 === 'Variant7')
const isVariant2 = computed(() => props.property1 === 'Variant2')
const isVariant3 = computed(() => props.property1 === 'Variant3')
const isVariant4 = computed(() => props.property1 === 'Variant4')
const isVariant9 = computed(() => props.property1 === 'Variant9')
const isVariant6 = computed(() => props.property1 === 'Variant6')
const isDefault = computed(() => props.property1 === 'Default')
const isCards = computed(() => props.property1 === 'Cards' && props.property2 === 'Variant3')

const buttonClasses = computed(() => {
  if (isCards.value) {
    return 'bg-white flex-col gap-[12px] justify-center overflow-clip px-[64px] py-[32px] rounded-[32px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06)]'
  }
  if (isVariant7.value) {
    return 'bg-white text-[#10cbe0]'
  }
  if (isVariant9.value) {
    return 'gap-[10px] rounded-[24px]'
  }
  if (isVariant5And9.value) {
    return 'gap-[10px] rounded-[24px]'
  }
  if (isVariant4.value) {
    return 'border-2 border-[#3e6cb4] text-[#3e6cb4]'
  }
  if (isVariant3.value) {
    return 'bg-[#10cbe0] text-white'
  }
  if (isVariant6.value) {
    return 'bg-[#10cbe0] text-white shadow-[0px_4px_4px_0px_rgba(16,203,224,0.25)]'
  }
  return 'bg-[#10cbe0] text-white'
})

const icon = computed(() => {
  if (isVariant5And9.value) return ''
  if (isVariant2.value) return 'arrow_forward'
  if (isCards.value) return 'call'
  return 'event_available'
})

const text = computed(() => {
  if (isVariant5Or9.value) return 'View Details'
  if (isVariant2.value) return 'Siguiente'
  if (isVariant3.value) return 'Siguiente'
  if (isCards.value) return 'Llamar'
  return 'Siguiente'
})

const textLabel = computed(() => {
  if (isVariant5And9.value) return 'View Details'
  return ''
})

const textClasses = computed(() => {
  if (isVariant2.value) return 'font-bold text-[#2c6dba] text-[17px]'
  if (isVariant5Or9.value) return 'font-bold text-[12px] text-[#2c6dba]'
  return 'font-bold text-white'
})

const showIcon = computed(() => {
  return !isVariant5And9.value || isCards.value
})

const showText = computed(() => {
  return isDefault.value || isVariant2.value || isVariant3.value
})
</script>

<style scoped>
.material-icons {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  display: inline-block;
  line-height: 1;
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
}
</style>
