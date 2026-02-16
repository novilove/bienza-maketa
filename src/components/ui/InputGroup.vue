<script setup>
import { ref, computed, watch } from 'vue'
import { formatRut } from '@/utils'

const props = defineProps({
  label: String,
  modelValue: String,
  type: { type: String, default: 'text' },
  placeholder: String,
  icon: String, // Nombre del icono de Material Icons
  rules: Function, // Función de validación
})

const emit = defineEmits(['update:modelValue'])

watch(
  () => props.modelValue,
  (newValue) => {
    if (props.placeholder == '12.345.678-9') {
      if (!newValue) return

      const formatted = formatRut(newValue)

      // Solo emitimos si el valor formateado es distinto al actual para evitar bucles
      if (formatted !== newValue) {
        emit('update:modelValue', formatted)
      }
    }
  },
)

const isFocused = ref(false)
const isTouched = ref(false)

// Estado 3: Validación
const isValid = computed(() => {
  if (!isTouched.value && !props.modelValue) return null
  return props.rules ? props.rules(props.modelValue) : true
})

const handleInput = (e) => {
  isTouched.value = true
  emit('update:modelValue', e.target.value)
}
</script>

<template>
  <div class="flex flex-col gap-2 mb-4 w-full font-['Open_Sans']">
    <label class="text-[#575756] font-bold text-sm ml-1">{{ label }}</label>

    <div
      class="relative flex items-center transition-all duration-300 border-2 rounded-[20px] px-4 py-3"
      :class="[
        /* Estado 1: Sin color (Reposo) */
        !isFocused && isValid === null ? 'border-[#DBE5E6] bg-gray-50' : '',
        /* Estado 2: Color Primary (Focus) */
        isFocused ? 'border-[#10CBDE] bg-white shadow-sm' : '',
        /* Estado 3: Validación (Éxito) */
        isValid === true && !isFocused ? 'border-[#10CBDE]/40 bg-white' : '',
        /* Estado 3: Validación (Error) */
        isValid === false && !isFocused ? 'border-red-400 bg-red-50' : '',
      ]"
    >
      <span v-if="label === 'Teléfono'" class="text-[#10CBDE] mr-2">+56</span>
      <input
        :type="type"
        :value="modelValue"
        @input="handleInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        :placeholder="placeholder"
        class="w-full bg-transparent outline-none text-[#6B7280] placeholder:text-gray-300 text-base"
      />

      <span v-if="isValid === true" class="material-icons text-[#10CBDE] scale-110"
        >check_circle</span
      >
      <span v-else-if="isValid === false" class="material-icons text-red-400">error</span>
      <span v-else class="material-icons text-gray-300">{{ icon }}</span>
    </div>
  </div>
</template>
<style scoped>
/* Transiciones suaves para los 3 estados */
input::placeholder {
  transition: opacity 0.3s ease;
}

input:focus::placeholder {
  opacity: 0.5;
}

/* Efecto de elevación suave en Focus */
.border-\[\#10CBDE\] {
  box-shadow: 0 4px 12px rgba(16, 203, 222, 0.08);
}

/* Estilo para los iconos de Material Design */
.material-icons {
  font-size: 20px;
  user-select: none;
}
</style>
