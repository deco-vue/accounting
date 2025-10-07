<template>
  <div class="loader-wrapper">
    <div class="custom-loader" />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.loader-wrapper {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(5px);
  border-radius: 8px;
}

.custom-loader {
  width: 30px;
  height: 14px;
  --c: linear-gradient(#0866ff 0 0);
  background:
    var(--c) 0% 50%,
    var(--c) 50% 50%,
    var(--c) 100% 50%;
  background-size: 5px 100%;
  background-repeat: no-repeat;
  animation: b1 0.6s infinite linear;
}
@keyframes b1 {
  33% {
    background-size:
      5px 10%,
      5px 100%,
      5px 100%;
  }
  50% {
    background-size:
      5px 100%,
      5px 10%,
      5px 100%;
  }
  66% {
    background-size:
      5px 100%,
      5px 100%,
      5px 10%;
  }
}
</style>
