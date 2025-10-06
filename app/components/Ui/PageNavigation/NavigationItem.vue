<script setup lang="ts">
defineProps<{
  item: {
    title: string;
    to: string;
  };
}>();
</script>

<template>
  <NuxtLink
    class="page-navigation-item px-6 py-3 rounded-lg bg-white text-[#01060F]"
    :to="item.to"
    >{{ item.title }}</NuxtLink
  >
</template>
