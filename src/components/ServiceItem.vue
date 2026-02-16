<template>
  <div class="flex flex-col gap-4">
    <h3 class="text-lg font-bold text-[#2c6dba]">{{ title }}</h3>
    <p class="text-sm text-[#6b7280]">{{ description }}</p>
    <div v-if="tags && tags.length" class="flex flex-wrap gap-2">
      <span
        v-for="tag in tags"
        :key="tag"
        class="bg-[rgba(16,203,222,0.1)] text-[#10cbe0] text-xs px-3 py-1 rounded-full"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  tags: Array,
  price: String,
  description_firts_part: String,
  description_second_part: String,
  videoName: String,
})
</script>
