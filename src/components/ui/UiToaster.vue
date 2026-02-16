<template>
  <ToastProvider>
    <div v-for="toast in toasts" :key="toast.id">
      <Toast v-bind="toast">
        <div class="grid gap-1">
          <ToastTitle v-if="toast.title">{{ toast.title }}</ToastTitle>
          <ToastDescription v-if="toast.description">{{ toast.description }}</ToastDescription>
        </div>
        <slot v-bind="toast.action">{{ toast.action }}</slot>
        <ToastClose />
      </Toast>
    </div>
    <ToastViewport />
  </ToastProvider>
</template>

<script>
import { useToast } from '@/hooks/use-toast'
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast'

export default {
  components: {
    Toast,
    ToastClose,
    ToastDescription,
    ToastProvider,
    ToastTitle,
    ToastViewport,
  },
  setup() {
    const { toasts } = useToast()
    return { toasts }
  },
}
</script>
