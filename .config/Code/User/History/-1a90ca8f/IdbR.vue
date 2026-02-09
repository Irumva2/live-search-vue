<template>
  <h1>WELCOME AGAIN TO VUE.JS SESSION</h1>

  <button v-on:click="displayMessage">ok</button>
  <center>
  <p v-for="n in 12">{{ number }}x {{ n }} = {{ number * n }}</p>
  </center>
</template>

<script setup>
function displayMessage() {
  alert("Button clicked");
}

import { ref} from "vue";
import { ScriptCompileContext } from "vue/compiler-sfc";

const number = ref(50);
ScriptCompileContext
