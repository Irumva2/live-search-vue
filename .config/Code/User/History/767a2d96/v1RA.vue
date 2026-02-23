<template>
  <div>
    <h1>User Page</h1>
    <p>Selected User ID: {{ userId }}</p>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = route.params.id
</script>
<style>
.page {
  max-width: 600px;
  margin: 50px auto;
  font-family: sans-serif;
}
a {
  text-decoration: none;
  color: #1e90ff;
}
a:hover {
  text-decoration: underline;
}
</style>