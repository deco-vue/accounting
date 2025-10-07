<script setup lang="ts">
import SidebarContent from "./content/index.vue";
import { debounce } from "~/services";

const search = ref("");

const { drivers, getDrivers, isLoading } = useDrivers();

const searchDrivers = debounce((e: any) => {
  drivers.value = [];
  getDrivers(e.target.value);
}, 500);

const clearSearch = () => {
  search.value = "";
  drivers.value = [];
  getDrivers();
};

getDrivers();
</script>

<template>
  <div class="drivers-sidebar min-w-[434px] rounded-2xl bg-white w-1/4">
    <div class="drivers-sidebar-header p-4 flex flex-col gap-3">
      <h3 class="font-medium text-[#1F2937]">Drivers</h3>
      <TableFilter> filter</TableFilter>
      <div class="flex items-center gap-2 bg-[#EFF3F6] rounded-lg p-2 h-[44px]">
        <img
          src="~/assets/icons/search-icon.svg"
          width="20"
          height="20"
          alt="search"
        />
        <input
          v-model="search"
          placeholder="Search"
          type="text"
          class="w-full bg-transparent outline-none"
          @input="searchDrivers"
        />
        <Icon
          v-if="search"
          name="i-lucide-x"
          class="cursor-pointer w-6 h-6"
          @click="clearSearch"
        />
      </div>
    </div>
    <SidebarContent :drivers="drivers" :is-loading="isLoading" />
  </div>
</template>

<style scoped>
.drivers-sidebar-header {
  box-shadow: 0px 4px 12px 0px #00000014;
}
</style>
