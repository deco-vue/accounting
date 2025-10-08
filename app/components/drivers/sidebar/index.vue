<script setup lang="ts">
import SidebarContent from "./content/index.vue";
import { debounce } from "~/services";
import type { DriverFilter } from "~/types/drivers";

const filter = ref<DriverFilter>({
  search: "",
  driver_type: "",
  status: "",
  subcompany: undefined,
});

const driverTypes = ref([
  {
    title: "Owner Operators",
    value: "owner_operator",
  },
  {
    title: "Company Drivers",
    value: "company",
  },
]);

const { drivers, getDrivers, isLoading, companies, getCompanies } =
  useDrivers();

const searchDrivers = debounce(() => {
  drivers.value = [];
  getDrivers(filter.value);
}, 500);

const clearSearch = () => {
  filter.value.search = "";
  drivers.value = [];
  getDrivers(filter.value);
};

const filterDrivers = () => {
  drivers.value = [];
  getDrivers(filter.value);
};

const resetFilters = () => {
  filter.value = {
    search: "",
    driver_type: "",
    status: "",
    subcompany: undefined,
  };
  filterDrivers();
};

getDrivers(filter.value);
getCompanies();
</script>

<template>
  <div class="drivers-sidebar min-w-[434px] rounded-2xl bg-white w-1/4">
    <div class="drivers-sidebar-header p-4 flex flex-col gap-3">
      <h3 class="font-medium text-[#1F2937]">Drivers</h3>
      <TableFilter @reset-filters="resetFilters">
        <div class="flex flex-col gap-2">
          <div class="w-full flex flex-col gap-2">
            <span class="text-sm font-medium text-black">Driver Type</span>
            <USelect
              v-model="filter.driver_type"
              class="h-[44px]"
              :items="driverTypes"
              label-key="title"
              value-key="value"
            />
          </div>
          <div class="w-full flex flex-col gap-2">
            <span class="text-sm font-medium text-black">Company</span>
            <USelect
              v-model="filter.subcompany"
              class="h-[44px]"
              :items="companies"
              label-key="name"
              value-key="company_id"
            />
          </div>
          <UButton
            variant="solid"
            class="flex justify-center cursor-pointer h-8"
            @click="filterDrivers"
            >Save</UButton
          >
        </div>
      </TableFilter>
      <div class="flex items-center gap-2 bg-[#EFF3F6] rounded-lg p-2 h-[44px]">
        <img
          src="~/assets/icons/search-icon.svg"
          width="20"
          height="20"
          alt="search"
        />
        <input
          v-model="filter.search"
          placeholder="Search"
          type="text"
          class="w-full bg-transparent outline-none"
          @input="searchDrivers"
        />
        <Icon
          v-if="filter.search"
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
