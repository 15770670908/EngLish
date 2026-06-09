<script setup lang="ts">
import  Search  from '@/components/Search/index.vue';
import { RouterView } from 'vue-router'
</script>

<template>
  <div>
    <RouterView />
    <Search />
  </div>
</template>

<style scoped>
</style>