<script setup lang="ts">
const navigation = [
  {
    title: "Loads",
    to: "/",
  },
  {
    title: "Drivers",
    to: "/drivers",
  },
  {
    title: "Employees",
    to: "/",
  },
  {
    title: "Vehicles",
    to: "/",
  },
  {
    title: "Recuring Extendes",
    to: "/",
  },
];
</script>

<template>
  <UiPageWrapper title="Drivers" :navigation="navigation">
    <div class="drivers py-4 flex flex-col gap-4">
      <DriversStatistics />
      <div class="drivers-content flex gap-6">
        <DriversSidebar />
        <DriversContent />
      </div>
    </div>
  </UiPageWrapper>
</template>
