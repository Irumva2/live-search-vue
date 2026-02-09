<template>
  <h1>WELCOME AGAIN TO VUE.JS SESSION</h1>

  <button v-on:click="displayMessage">ok</button>
</template>

<script></script>
export default {
  methods: {
    displayMessage() {
      alert("Hello, Vue.js!");
    }
  }
}
</script>