<template>
  <div class="panel">
    <h3>{{ name }}</h3>
    <p>Status: Ready</p>
    <p>Time: 10:00</p>
  </div>
</template>

<script setup>
defineProps({
  name: String
})
</script>

<style scoped>
.panel {
  background: #1e293b;
  padding: 15px;
  border-radius: 10px;
  width: 150px;
  text-align: center;
}
</style>
