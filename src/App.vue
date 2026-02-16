<template>
  <div class="inset-0 bg-black/30">
    <UiToast />

    <MainHeader @toggle="sidebarOpen = !sidebarOpen" />
    <Sidebar :is-open="sidebarOpen" @close="closeSidebar" />
    <RouterView />
  </div>
</template>
<script setup>
import { ref } from 'vue'
import UiToast from '@/components/ui/UiToast.vue'
import MainHeader from '@/components/common/MainHeader.vue'

import Sidebar from '@/components/common/MainSidebar.vue'
const sidebarOpen = ref(false)
const closeSidebar = () => {
  sidebarOpen.value = false
}
</script>
