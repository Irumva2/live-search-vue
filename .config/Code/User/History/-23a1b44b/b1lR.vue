<template>
  <nav>
  <router-link to="/home">HOME/</router-link>
  <router-link to="/info">INFO/</router-link>
  <router-link to="/signup">SignUp/</router-link>
  <router-link to="/login">Login/</router-link>
  <router-link to="notfound">Hell nah</router-link>
  </nav>
  <RouterView/>
</template>
<script setup>
import{RouterView}from "vue-router";
</script>