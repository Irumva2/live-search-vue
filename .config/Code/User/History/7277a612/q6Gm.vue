<template>
     <button style="margin:20; background-color: skyblue">{{  props.text}}</button>
</template>

<script setup>

const props = defineProps(["text"])
</script>