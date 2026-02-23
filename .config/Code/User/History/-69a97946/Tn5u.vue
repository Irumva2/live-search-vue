<template>
  <div>
    <h1>404 - Page Not Found</h1>
    <RouterLink to="/">Go Back Home</RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
<style>
.page {
  max-width: 600px;
  margin: 50px auto;
  font-family: sans-serif;
  text-align: center;
}
a {
  text-decoration: none;
  color: #1e90ff;
}
a:hover {
  text-decoration: underline;
}
</style>