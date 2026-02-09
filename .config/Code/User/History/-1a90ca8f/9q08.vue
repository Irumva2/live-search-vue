<template>
  <h1>WELCOME AGAIN TO VUE.JS SESSION</h1>

  <button v-on:click="displayMessage">ok</button>
  <center>
  <input type="number" v-model="number">
  <p v-for="n in 12">{{ number }}x {{ n }} = {{ number * n }}</p>
  </center>
</template>

<script setup>
function displayMessage() {
  alert("Button clicked");
}

import { ref} from "vue";

const number = ref(2);
</script>
