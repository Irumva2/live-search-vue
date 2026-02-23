<template>
  <nav>
  <router-link to="/Home">home/</router-link>
  <router-link to="/Gameboard">Gameboard</router-link>
  </nav>
  <RouterView />
</template>
<script setup>
import { RouterView } from 'vue-router'
</script>