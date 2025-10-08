<script setup lang="ts">
const emit = defineEmits<{
  resetFilters: [];
}>();
const isOpen = ref(false);

const resetFilters = () => {
  isOpen.value = false;
  emit("resetFilters");
};
</script>

<template>
  <div class="table-filter">
    <div class="flex items-center gap-3">
      <UButton
        class="!bg-[#EFF3F6] text-black w-6 h-6 p-0 flex items-center justify-center"
        @click="isOpen = !isOpen"
      >
        <img
          src="~/assets/icons/arrow-down.svg"
          width="11"
          height="7"
          alt="filter"
          :class="isOpen ? 'rotate-180' : ''"
        />
      </UButton>
      <span class="font-medium text-[#1F2937] text-sm">Filters</span>
      <Button
        class="text-[#01060F] flex items-center gap-1 cursor-pointer text-sm ml-auto"
        @click="resetFilters"
      >
        <Icon name="i-lucide-refresh-cw" />
        <span>Reset</span>
      </Button>
    </div>
    <div v-show="isOpen" class="table-filter-content mt-2">
      <slot />
    </div>
  </div>
</template>

<style scoped></style>
