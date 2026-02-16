<template>
  <section class="">
    <div class="relative w-full h-56 md:h-72 lg:h-96 overflow-hidden rounded-lg">
      <video
        :src="videoSrc"
        autoplay
        muted
        loop
        playsinline
        class="absolute inset-0 w-full h-full object-cover"
      ></video>
    </div>

    <div class="max-w-4xl mx-auto px-6 py-8">
      <!--    <div class="absolute inset-0 bg-black/30"></div> -->
      <div class="relative flex flex-col items-center justify-center h-full text-center px-4 py-6">
        <h1 class="text-[48px] md:text-[60px] font-title text-[#2c6dba]">{{ title }}</h1>
        <p class="mt-2 font-body text-[12px] lg:text-[14px] text-[#575756] max-w-2xl">
          {{ subtitle }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const videoSrc = 'src/assets/video/nuevos/home.mp4'
const props = defineProps({
  title: { type: String, default: '¿Que hacemos en Bienza?' },
  subtitle: {
    type: String,
    default:
      'Acompañamos a las personas a recuperar y mejorar su movimiento, integrando kinesiología, quiropraxia y masoterapia desde un enfoque clínico, consciente y humano. Escuchamos, evaluamos y tratamos con criterio profesional, utilizando tecnología y atención personalizada para que cada cuerpo vuelva a moverse con confianza y equilibrio.',
  },
})
</script>

<style scoped></style>
