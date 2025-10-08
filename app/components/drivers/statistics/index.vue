<script setup lang="ts">
import StatisticsItem from "./item.vue";
import DriversIcon from "~/assets/images/drivers/truck-icon.svg";
import OperatorsIcon from "~/assets/images/drivers/operators-icon.svg";
import OwnerDriversIcon from "~/assets/images/drivers/owner-drivers.svg";
import AvailableIcon from "~/assets/images/drivers/available-icon.svg";

const { analytics, getAnalytics } = useDrivers();

const items = computed(() => {
  if (!analytics.value.total) return [];
  return [
    {
      title: "Total Drivers",
      value: analytics.value.total,
      icon: DriversIcon,
    },
    {
      title: "Owner Operators",
      value: analytics.value.by_type[1].count,
      icon: OperatorsIcon,
    },
    {
      title: "Company Drivers",
      value: analytics.value.by_type[0].count,
      icon: OwnerDriversIcon,
    },
    {
      title: "Available",
      value: analytics.value.by_status[0].count,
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
