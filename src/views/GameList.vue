<script setup lang="ts">
import { ref } from 'vue'
import Game from '../components/Game.vue'

interface GameItem {
  id: number
  title: string
}

const newGameTitle = ref<string>('')
const games = ref<GameItem[]>([
  { id: 1, title: 'Zelda: Breath of the Wild' },
  { id: 2, title: 'The Legend of Zelda: Ocarina of Time' },
  { id: 3, title: 'Super Mario Odyssey' },
])
const nextGameId = ref<number>(4)

function addNewGame() {
  if (!newGameTitle.value) return
  games.value.push({ id: nextGameId.value++, title: newGameTitle.value })
  newGameTitle.value = ''
}
</script>

<template>
	<form v-on:submit.prevent="addNewGame">
    <label for="new-game">Add a game </label>
    <input
      v-model="newGameTitle"
      id="new-game"
      placeholder="E.g. Monster Hunter Rise"
    />
    <button>Add</button>
  </form>
  <ul>
    <game    
      v-for="(game, index) in games"
      :key="game.id"
      :title="game.title"
      @remove="games.splice(index, 1)"
    ></game>
  </ul>
</template>