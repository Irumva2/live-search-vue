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
// Sample user data as requested in the homework
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
]
</script>