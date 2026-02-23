<template>
  <div>
    <h1>User Page</h1>
    <p>User ID: {{ userId }}</p>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

// Initialize the route object
const route = useRoute()

// Access the dynamic parameter 'id' from the URL
const userId = route.params.id
</script>