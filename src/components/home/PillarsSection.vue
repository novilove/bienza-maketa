<template>
  <section class="px-6">
    <div class="max-w-4xl mx-auto py-8">
      <div class="text-center mb-6">
        <h2 class="text-[48px] md:text-[56px] lg:text-[72px] font-title text-[#2c6dba]">
          Pilares terapéuticos
        </h2>
      </div>
      <div class="grid lg:grid-cols-2 sm:grid-cols-1 gap-4">
        <PillarCardStic
          icon="pilar-tecno.png"
          title="Tecnologia"
          body="Ciencia, manos clínicas y tecnología para recuperar movilidad con tranquilidad"
        />
        <PillarCardStic
          icon="pilar-acompañamiento.png"
          title="Acompañamiento"
          body="Profesionales que te guían en cada paso para una recuperación consciente y segura"
        />
        <PillarCardStic
          icon="pilar-reahabilitacion.png"
          title="Rehabilitación"
          body="Cada rehabilitación es un proceso personal acompañado con respeto y criterio clínico"
        />
        <PillarCardStic
          icon="pilar-bienestar.png"
          title="Bienestar"
          body="Promovemos el bienestar como práctica diaria para moverte mejor y vivir con mayor calma"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import PillarCardStic from './PillarCardStic.vue'
</script>

<style scoped></style>
