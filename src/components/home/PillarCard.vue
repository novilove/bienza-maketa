<template>
  <!--   router-link :to="link" -->
  <div
    @click="isSelected = !isSelected"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    :class="[
      'rounded-[32px] flex flex-col cursor-pointer transition-all duration-300',
      isSelected || isHovered
        ? 'bg-white border-2 border-[#10cbe0] shadow-[0px_2px_4px_0px_#10cbe0] p-6 gap-6'
        : 'bg-white shadow-sm p-6 gap-2',
    ]"
  >
    <!-- Icon section - expands on hover/select -->
    <div
      :class="[
        'rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300',
        'w-[74px] h-[74px] bg-[rgba(0,207,225,0.1)]',
      ]"
    >
      <!-- Inner circle border for selected state -->
      <!--     v-if="isSelected || isHovered" -->
      <div
        class="absolute w-[40px] h-[40px] rounded-full border-[1.667px] border-[rgba(0,207,225,0.4)]"
      />
      <!--       <span :class="['material-icons transition-all duration-300', 'text-[#00cfe1] text-[30px]']">
        {{ icon }}
      </span> -->
      <img
        :src="`src/assets/icons/${icon}`"
        :alt="title"
        class="w-[24px] h-[24px] object-contain transition-all duration-300"
      />
    </div>

    <!-- Content section - only shown on hover/select -->
    <div v-if="isSelected || isHovered" class="flex flex-col gap-3 w-full">
      <div class="flex items-start justify-between w-full">
        <div class="flex-1">
          <div class="text-[20px] text-[#2c6dba] font-['Bayer_Sans'] tracking-[1px] mb-3">
            {{ title }}
          </div>
          <div class="text-[14px] text-[#6b7280] font-['Loew'] tracking-[-0.56px] leading-[20px]">
            {{ body }}
          </div>
        </div>
      </div>
      <div class="flex items-center justify-end mt-2">
        <span class="material-icons text-[#8d8d8d] text-[24px]">chevron_right</span>
      </div>
    </div>

    <!-- Collapsed state - title and body on hover/select -->
    <div v-else class="flex flex-col gap-3 w-full">
      <div class="text-[16px] text-[#2c6dba] font-title">{{ title }}</div>
      <div class="text-[14px] text-[#6b7280] font-body">{{ body }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: String,
  body: String,
  link: String,
  icon: { type: String, default: 'favorite' },
})

const isSelected = ref(false)
const isHovered = ref(false)
</script>

<style scoped></style>
