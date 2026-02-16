<script setup>
defineProps({
  isOpen: Boolean,
  pdfUrl: String,
  title: String,
})

const emit = defineEmits(['close'])
</script>

<template>
  <Transition name="fade">
    <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div @click="emit('close')" class="absolute inset-0 bg-[#575756]/40 backdrop-blur-sm"></div>

      <div
        class="relative bg-white w-full max-w-5xl h-[85vh] rounded-[30px] shadow-2xl overflow-hidden flex flex-col"
      >
        <div class="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 class="text-[#575756] font-bold text-xl">{{ title || 'Documento Bienza' }}</h3>
          <button
            @click="emit('close')"
            class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-red-50 hover:text-red-400 transition-colors"
          >
            <span class="material-icons">close</span>
          </button>
        </div>

        <div class="flex-1 bg-gray-100">
          <iframe :src="pdfUrl" class="w-full h-full border-none" type="application/pdf"></iframe>
        </div>

        <div class="p-4 bg-white text-center">
          <button
            @click="emit('close')"
            class="bg-[#10CBDE] text-white px-8 py-3 rounded-[20px] font-bold shadow-lg hover:brightness-110 transition-all"
          >
            Cerrar Visor
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Ajuste para que el iframe se vea bien en móviles */
iframe {
  display: block;
}
</style>
