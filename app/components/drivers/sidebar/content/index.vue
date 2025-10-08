<script setup lang="ts">
import type { Driver } from "~/types/drivers";
defineProps<{
  drivers: Driver[];
  isLoading: boolean;
}>();
</script>

<template>
  <div class="drivers-sidebar-content p-4 pr-2">
    <div class="flex flex-col gap-3 overflow-y-auto h-screen">
      <div
        v-for="driver in drivers"
        :key="driver.driver_id"
        class="flex flex-col gap-3 p-4 rounded-xl bg-[#EFF3F6] cursor-pointer mr-2"
      >
        <div class="flex items-center gap-2">
          <span class="text-sm font-medium">{{ driver.driver_type }}</span>
          <UBadge
            class="rounded-[50px] ml-auto"
            :label="`Pay Per:${driver.pay_percentage} %`"
            variant="outline"
            color="neutral"
          />
          <UBadge
            class="rounded-[50px]"
            :label="driver.status"
            variant="outline"
            color="neutral"
          />
          <span class="text-sm font-medium">{{ driver.email }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-sm font-semibold text-black">{{
            driver.full_name
          }}</span>
          <UBadge
            v-if="driver.subcompany"
            class="rounded-[50px]"
            :label="driver.subcompany.name"
            variant="outline"
            color="neutral"
          />
        </div>
        <div class="flex items-center gap-2">
          <div v-if="driver.phone_number" class="flex align-items-center gap-1">
            <img
              src="~/assets/icons/phone-icon.svg"
              alt="phone"
              class="w-4 h-4"
            />
            <span class="text-sm font-medium">{{ driver.phone_number }}</span>
          </div>
          <div v-if="driver.email" class="flex align-items-center gap-1">
            <img
              src="~/assets/icons/envelope-icon.svg"
              alt="location"
              class="w-4 h-4"
            />
            <span class="text-sm font-medium">{{ driver.email }}</span>
          </div>
        </div>
      </div>
      <div
        v-if="isLoading"
        class="relative flex flex-shrink-0 justify-center items-center h-[60px]"
      >
        <UiBaseLoader />
      </div>
      <div
        v-if="drivers.length === 0 && !isLoading"
        class="flex items-center justify-center h-[60px]"
      >
        <p class="text-sm font-medium text-black">No drivers found</p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
