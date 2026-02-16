<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="flex flex-col gap-[13.323px] items-center p-[13.323px] relative">
    <!-- Profile Image -->
    <div class="relative shrink-0 w-24 h-24 rounded-full overflow-hidden border-2 border-[#10cbe0]">
      <img :src="image" alt="Team member" class="w-full h-full object-cover" />
    </div>

    <!-- Name and Role -->
    <div class="flex flex-col items-center justify-center w-full gap-1">
      <h3 class="text-[24px] font-['Bayer_Sans'] text-[#575756] text-center tracking-[1.2px]">
        {{ name }}
      </h3>
      <p class="text-[14px] font-bold text-[#10cbe0] text-center">
        {{ role }}
      </p>
    </div>

    <!-- Description -->
    <div class="text-center">
      <p class="text-[12px] text-[#6b7280] leading-[14px] tracking-[-0.3108px] w-64 font-['Loew']">
        {{ description }}
      </p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap');
</style>
