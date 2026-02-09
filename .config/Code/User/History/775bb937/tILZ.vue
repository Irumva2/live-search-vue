<template>
  <div :class="['square', color]"></div>
</template>

<script setup>
defineProps({
  color: String
})
</script>

<style scoped>
.square {
  width: 70px;
  height: 70px;
}

.light {
  background: #e5e7eb;
}

.dark {
  background: #475569;
}
</style>
