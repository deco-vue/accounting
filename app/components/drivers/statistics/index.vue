<script setup lang="ts">
import StatisticsItem from "./item.vue";
import DriversIcon from "~/assets/images/drivers/truck-icon.svg";
import OperatorsIcon from "~/assets/images/drivers/operators-icon.svg";
import OwnerDriversIcon from "~/assets/images/drivers/owner-drivers.svg";
import AvailableIcon from "~/assets/images/drivers/available-icon.svg";
import type { DriverAnalyticsItem } from "~/types/drivers";

const { analytics, getAnalytics } = useDrivers();

const items = computed<DriverAnalyticsItem[]>(() => {
  if (!analytics.value.total) return [];
  return [
    {
      value: String(analytics.value.total || 0),
      title: "Total Drivers",
      icon: DriversIcon,
    },
    {
      value: String(analytics.value.by_type[1]?.count || 0),
      title: "Owner Operators",
      icon: OperatorsIcon,
    },
    {
      value: String(analytics.value.by_type[0]?.count || 0),
      title: "Company Drivers",
      icon: OwnerDriversIcon,
    },
    {
      value: String(analytics.value.by_status[0]?.count || 0),
      title: "Available",
      icon: AvailableIcon,
    },
  ];
});

getAnalytics();
</script>

<template>
  <div class="statistics w-full flex gap-6 items-center">
    <StatisticsItem v-for="item in items" :key="item.title" :item="item" />
  </div>
</template>
