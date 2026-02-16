<template>
  <section class="px-6">
    <div class="max-w-4xl mx-auto">
      <div class="relative rounded-[40px] overflow-hidden">
        <img
          :src="bgImage"
          alt="Filosofia background"
          class="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div
          class="relative z-10 flex flex-col items-center justify-center py-16 px-8 text-center text-white"
        >
          <div class="text-[14px] font-sub-title mb-4">Nuestra filosofia</div>
          <h2
            class="text-[48px] md:text-[56px] lg:text-[72px] font-title leading-tight tracking-normal max-w-2xl mx-auto"
          >
            Que tu bienestar sea habitual
          </h2>
          <div class="mt-8 w-20 h-1 bg-[#10cbe0] rounded"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const bgImage = 'src/assets/images/degrade_home_1.png'
</script>

<style scoped>
@media (min-width: 768px) {
  h2 {
    font-size: 40px;
  }
}
</style>
