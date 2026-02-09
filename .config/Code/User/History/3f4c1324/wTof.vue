<template>
  <div class="board">
    <ChessSquare
      v-for="(square, index) in squares"
      :key="index"
      :color="square"
    />
  </div>
</template>

<script setup>
import ChessSquare from './ChessSquare.vue'

const squares = Array.from({ length: 64 }, (_, i) =>
  (Math.floor(i / 8) + i) % 2 === 0 ? 'light' : 'dark'
)
</script>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(8, 70px);
  grid-template-rows: repeat(8, 70px);
  border: 4px solid #334155;
}
</style>
