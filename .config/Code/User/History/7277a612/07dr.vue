<template>
     <button style="margin:20; background-color: skyblue; color:aqua; padding: 5px 40px; border:none">
     {{  props.text}}
     </button>
</template>

<script setup>

const props = defineProps(["text"])
</script>