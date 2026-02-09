<template>
  <div class="app">
    <Header />
    <div class="game-layout">
      <PlayerPanel name="Player 1" />
      <ChessBoard />
      <PlayerPanel name="Player 2" />
    </div>
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import ChessBoard from './components/ChessBoard.vue'
import PlayerPanel from './components/PlayerPanel.vue'
</script>

<style>
.app {
  font-family: Arial, sans-serif;
  background: #0f172a;
  color: white;
  min-height: 100vh;
}

.game-layout {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}
</style>
