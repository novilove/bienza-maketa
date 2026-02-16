<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const toast = computed(() => store.state.toast)

const icons = {
  success: 'check_circle',
  error: 'error',
  info: 'info',
}

const close = () => store.commit('HIDE_TOAST')
</script>

<template>
  <Transition name="toast">
    <div
      v-if="toast.show"
      class="fixed top-20 right-0 -translate-x-1/2 z-[100] w-[90%] max-w-[350px]"
    >
      <div
        class="bg-white shadow-2xl rounded-[25px] p-4 border border-gray-50 flex items-center gap-4"
      >
        <div
          :class="[
            'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
            toast.type === 'success' ? 'bg-[#10CBDE]/10 text-[#10CBDE]' : 'bg-red-50 text-red-400',
          ]"
        >
          <span class="material-icons text-[24px]">{{ icons[toast.type] }}</span>
        </div>

        <div class="flex-1">
          <p class="text-[#575756] text-sm font-bold leading-tight">
            {{ toast.message }}
          </p>
        </div>

        <button @click="close" class="text-gray-300 hover:text-gray-500 transition-colors">
          <span class="material-icons text-[18px]">close</span>
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.toast-enter-from {
  opacity: 0;
  transform: translate(-50%, 20px);
}
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 10px);
}
</style>
