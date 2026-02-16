<template>
  <!--   <div class="z-50">
    <div class="min-h-screen flex flex-col z-50">
      <main class="flex-grow"></main>
 -->
  <div
    class="bottom-0 left-0 right-0 z-[40] w-full h-[100px] p-[24px] flex items-center justify-between fixed bg-transparent"
    data-node-id="52:2773"
  >
    <!-- class="backdrop-blur-[12.923px] bg-[rgba(255,255,255,0.9)] border-[#f3f4f6] border-[1.077px] border-solid content-stretch flex items-center justify-between h-[99px] px-[26px] py-[36px] sticky bottom-0 left-0 z-50 w-full" -->
    <!-- CTA Button -->
    <router-link
      :to="link"
      class="bg-[#10cbe0] max-w-4xl mx-auto flex gap-[10px] items-center justify-center px-[15px] py-[20px] rounded-[24px] text-white w-full font-bold transition-all duration-300 active:scale-[0.98] hover:brightness-110 shadow-lg animate-pulse-bienza"
    >
      <span v-if="iconBefore" class="material-icons text-[24px]"
        ><!-- event_available -->
        {{ iconBefore }}</span
      >
      <span class="text-[17.231px] tracking-[1.7231px] whitespace-nowrap text-sub-title">
        <!--         Agendar ahora -->{{ title }}
      </span>
      <span v-if="iconAfter" class="material-icons text-[24px]">{{ iconAfter }}</span>
    </router-link>
  </div>
  <!--   </div>
  </div> -->
</template>

<script setup>
defineProps({
  title: String,
  link: { type: String, default: '/' },
  iconBefore: { type: String, default: null },
  iconAfter: { type: String, default: null },
})
</script>

<style scoped>
.material-icons {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  display: inline-block;
  line-height: 1;
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
}
.animate-pulse-bienza {
  /* Nombre de la animación | Duración | Curva de tiempo | Repetición infinita */
  animation: pulse-bienza 1s ease-in-out infinite;
}

@keyframes pulse-bienza {
  0% {
    transform: scale(1);
    /* Sombra inicial sutil */
    box-shadow:
      0 0 0 0 rgba(16, 203, 224, 0.4),
      0 10px 15px -3px rgba(16, 203, 224, 0.1);
  }

  50% {
    transform: scale(1.04);
    /* El blur se expande y se vuelve más transparente */
    box-shadow:
      0 0 25px 10px rgba(16, 203, 224, 0.2),
      0 20px 25px -5px rgba(16, 203, 224, 0.1);
  }

  100% {
    transform: scale(1);
    /* Regresa al estado original */
    box-shadow:
      0 0 0 0 rgba(16, 203, 224, 0),
      0 10px 15px -3px rgba(16, 203, 224, 0.1);
  }
}

/* Pausar la animación cuando el usuario pone el mouse encima para no molestar el clic */
.animate-pulse-bienza:hover {
  animation-play-state: paused;
}
</style>
