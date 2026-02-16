<script setup>
import { computed } from 'vue';
import { X } from 'lucide-vue-next';

const props = defineProps({
  variant: {
    type: String,
    default: 'default'
  },
  class: String
});

const emit = defineEmits(['close']);

const toastVariants = {
  default: "border bg-white text-[#575756]", // Gris oscuro corporativo [cite: 201]
  destructive: "destructive group border-red-500 bg-red-600 text-white",
};

const classes = computed(() => {
  return [
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border p-6 pr-8 shadow-lg transition-all",
    "animate-in fade-in slide-in-from-top-full sm:slide-in-from-bottom-full",
    toastVariants[props.variant] || toastVariants.default,
    props.class
  ].join(' ');
});
</script>

<template>
  <div :class="classes" role="status">
    <div class="grid gap-1">
      <slot />
    </div>
    <button 
      @click="emit('close')"
      class="absolute right-2 top-2 rounded-md p-1 text-[#8D8D8D] opacity-0 transition-opacity group-hover:opacity-100 hover:text-[#575756] focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#10CBDE]"
    >
      <X class="h-4 w-4" />
    </button>
  </div>
</template>