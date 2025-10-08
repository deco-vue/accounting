<script setup lang="ts">
</script>

<template>
  <UDashboardPanel id="home">
    <template #header>
      <UiHeader title="Invoice Batches" />
    </template>

    <template #body>
      <InvoiceBatchesStatistics />
      <UiTable/>
    </template>
  </UDashboardPanel>
</template>
