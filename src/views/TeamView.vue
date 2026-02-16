<script setup>
import TeamCard from '../components/team/TeamCard.vue'

import MainFooter from '@/components/common/MainFooter.vue'

const teamMembers = [
  {
    id: 1,
    name: 'Cristobal Ramirez',
    role: 'Director clínico',
    image: 'src/assets/images/cristobal.png',
    description:
      'Focus on restoring your physical function and mobility through movement. Focus on restoring your physical function and mobility through movement.',
  },
  {
    id: 2,
    name: 'Luis Cardemil',
    role: 'Director clínico',
    image: 'src/assets/images/luis.png',
    description:
      'Focus on restoring your physical function and mobility through movement. Focus on restoring your physical function and mobility through movement.',
  },
  /*  {
    id: 3,
    name: 'Cristobal Ramirez',
    role: 'Director clínico',
    image: 'http://localhost:3845/assets/0cfb2489a0f62dcafa04d69f3c97d691a3d72c4c.svg',
    description:
      'Focus on restoring your physical function and mobility through movement. Focus on restoring your physical function and mobility through movement.',
  },
  {
    id: 4,
    name: 'Cristobal Ramirez',
    role: 'Director clínico',
    image: 'http://localhost:3845/assets/91568818c6828a8f7e32bc68a1d7a7c2fe0a6166.svg',
    description:
      'Focus on restoring your physical function and mobility through movement. Focus on restoring your physical function and mobility through movement.',
  }, */
]
</script>

<template>
  <div class="min-h-screen bg-[#fafafa] flex flex-col">
    <MainFooter title="Agendar ahora" iconBefore="event_available" link="especialidades" />

    <div class="flex-1 flex flex-col">
      <!-- Page Title -->
      <div class="py-[40px] px-[24px] text-center">
        <h1 class="text-[32px] font-['Bayer_Sans'] text-[#2c6dba] tracking-[1.6px]">
          Nuestro equipo
        </h1>
      </div>

      <!-- Team Grid (2 columns) -->
      <div class="flex flex-col px-[24px] pb-[32px] gap-8">
        <!-- Row 1 -->
        <div class="grid grid-cols-2 gap-4">
          <TeamCard
            v-for="member in teamMembers.slice(0, 2)"
            :key="member.id"
            :name="member.name"
            :role="member.role"
            :image="member.image"
            :description="member.description"
          />
        </div>

        <!-- Row 2 -->
        <div class="grid grid-cols-2 gap-4">
          <TeamCard
            v-for="member in teamMembers.slice(2, 4)"
            :key="member.id"
            :name="member.name"
            :role="member.role"
            :image="member.image"
            :description="member.description"
          />
        </div>
      </div>

      <!-- Featured Image Section -->
      <div class="px-[24px] py-[40px]">
        <div class="relative rounded-[24px] overflow-hidden h-[400px]">
          <img
            src="../assets/images/equipo.png"
            alt="Team featured"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');
/* @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap');
 */
.material-icons {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  font-size: inherit;
  display: inline-block;
  line-height: 1;
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
}
</style>
