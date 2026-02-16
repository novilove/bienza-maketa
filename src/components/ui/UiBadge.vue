<template>
  <div
    class="bg-[rgba(0,207,225,0.1)] flex items-center gap-[8px] px-[12px] py-[6px] rounded-[16px] text-[12px] text-[#00cfe1]"
  >
    <span v-if="icon" class="material-icons text-[14px]">{{ icon }}</span>
    <span>{{ label }}</span>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Badge',
  },
  icon: {
    type: String,
    default: '',
  },
})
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
