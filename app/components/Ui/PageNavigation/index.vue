<script setup lang="ts">
import PageNavigationItem from "./NavigationItem.vue";

defineProps<{
  items: {
    title: string;
    to: string;
  }[];
}>();
</script>

<template>
  <div class="page-navigation flex gap-2 items-center">
    <PageNavigationItem v-for="item in items" :key="item.title" :item="item" />
  </div>
</template>

<style scoped>
.router-link-active {
  color: var(--color-white);
  background-color: #0866ff;
}
</style>
