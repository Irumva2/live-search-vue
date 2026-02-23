<script setup>
import { useRoute } from 'vue-router' // Double check this is imported

const route = useRoute()
const userId = route.params.id
</script>

<template>
  <div>
    <h1>User Page</h1>
    <p>User ID: {{ userId }}</p>
  </div>
</template>