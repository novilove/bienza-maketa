<template>
  <div
    class="bg-[rgba(16,203,222,0.1)] rounded-[12px] border border-[#10cbe0] border-solid p-4 flex gap-3"
  >
    <span class="material-icons text-[#10cbe0] text-[20px] shrink-0">info</span>
    <div class="flex flex-col gap-1">
      <h4 class="font-semibold text-[#10cbe0] text-sm">{{ title }}</h4>
      <p class="text-[#6b7280] text-sm">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Tip',
  },
  message: {
    type: String,
    required: true,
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
