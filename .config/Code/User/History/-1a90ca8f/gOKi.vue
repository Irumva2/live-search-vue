<template>
  <h1>WELCOME AGAIN TO VUE.JS SESSION</h1>

  <button v-on:click="displayMessage">ok</button>
</template>

<script setup>
function displayMessage() {
  alert("Button clicked");9
}

</script>
