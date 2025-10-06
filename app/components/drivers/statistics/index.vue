<script setup lang="ts">
import StatisticsItem from "./item.vue";

defineProps<{
  items: {
    title: string;
    value: string;
    icon: string;
  }[];
}>();
</script>

<template>
  <div class="statistics w-full flex gap-6 items-center">
    <StatisticsItem v-for="item in items" :key="item.title" :item="item" />
  </div>
</template>
