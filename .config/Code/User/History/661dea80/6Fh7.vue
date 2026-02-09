<template>
    <h1>TIC TAC GAME</h1>
    <ol>
        <li v-for="names in names">{{ names }}</li>
    
    </ol>
</template>

<script setup>
const names = [ "Japhet","Johan","Joanna","Jean","Jules","Junior","caella","Heritier"];
</script>