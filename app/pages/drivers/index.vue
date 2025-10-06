<script setup lang="ts">
import DriversIcon from "~/assets/images/drivers/truck-icon.svg";
import OperatorsIcon from "~/assets/images/drivers/operators-icon.svg";
import OwnerDriversIcon from "~/assets/images/drivers/owner-drivers.svg";
import AvailableIcon from "~/assets/images/drivers/available-icon.svg";
const navigation = [
  {
    title: "Drivers",
    to: "/drivers",
  },
  {
    title: "Add Driver",
    to: "/drivers/add",
  },
];

const statistics = [
  {
    title: "Total Drivers",
    value: "100",
    icon: DriversIcon,
  },
  {
    title: "Owner Operators",
    value: "$2,850,001",
    icon: OperatorsIcon,
  },
  {
    title: "Company Drivers",
    value: "252",
    icon: OwnerDriversIcon,
  },
  {
    title: "Available",
    value: "1000",
    icon: AvailableIcon,
  },
];
</script>

<template>
  <UiPageWrapper title="Drivers" :navigation="navigation">
    <div class="drivers py-4 flex flex-col gap-4">
      <DriversStatistics :items="statistics" />
      <div class="drivers-content flex gap-6">
        <DriversSidebar />
        <DriversContent />
      </div>
    </div>
  </UiPageWrapper>
</template>
