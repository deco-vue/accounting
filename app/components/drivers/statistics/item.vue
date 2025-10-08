<script setup lang="ts">
import type { DriverAnalyticsItem } from "~/types/drivers";
defineProps<{
  item: DriverAnalyticsItem;
}>();
</script>

<template>
  <div
    class="statistics-item flex gap-4 py-4 px-5 rounded-2xl bg-white flex-1 flex-shrink-0"
  >
    <img
      :src="item.icon"
      alt="icon"
      height="55"
      :width="55"
      class="statistics-item-icon"
    />
    <div class="flex flex-col gap-1 font-medium">
      <span class="text-[#6B7073]">{{ item.title }}</span>
      <span class="text-2xl font-bold">{{ item.value }}</span>
    </div>
  </div>
</template>
