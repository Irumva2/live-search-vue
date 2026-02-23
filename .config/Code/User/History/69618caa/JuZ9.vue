<template>
  <div>
    <h1>Home Page</h1>

    <ul>
     <li v-for="user in users" :key="user.id">
  <RouterLink :to="`/user/${user.id}`">
    {{ user.name }}
  </RouterLink>
</li>
    </ul>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'  

const users = [
  { id: 1, name: 'Junior' },
  { id: 2, name: 'Shima' },
  { id: 3, name: 'Clarene' },
]
</script>
<style>
.page {
  max-width: 600px;
  margin: 50px auto;
  font-family: sans-serif;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin: 10px 0;
}
a {
  text-decoration: none;
  color: #1e90ff;
}
a:hover {
  text-decoration: underline;
}
</style>