<template>
  <div>
    <h1>User Page</h1>
    <p>User ID: {{ userId }}</p>
    <RouterLink to="/">Back to Home</RouterLink>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
// Extract the 'id' parameter from the current route
const userId = route.params.id
</script>