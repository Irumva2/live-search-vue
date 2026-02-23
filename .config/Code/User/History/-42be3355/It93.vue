<template>
  <nav>
  <router-link to="/home">home/</router-link>
  <router-link to="/Gameboard">gameboard</router-link>
  </nav>
  <RouterView />
</template>
<script setup>
import { RouterView } from 'vue-router'
</script>