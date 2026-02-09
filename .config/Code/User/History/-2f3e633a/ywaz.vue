<template>
  <div class="app">
    <Header />

    <div class="game">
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
  background: #0f172a;
  min-height: 100vh;
  color: white;
}

.game {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
}
</style>
