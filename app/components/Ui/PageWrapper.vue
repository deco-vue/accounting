<script setup lang="ts">
defineProps<{
  title: string
  navigation: {
    title: string
    to: string
  }[]
}>()
</script>

<template>
  <div class="page-wrapper">
    <div class="page-wrapper-header">
      <UiPageNavigation :items="navigation" />
    </div>
    <slot />
  </div>
</template>

<style scoped>
.page-wrapper {
  width: 100%;
  padding: 18px 50px;
  background-color: #EFF3F6;
}
</style>