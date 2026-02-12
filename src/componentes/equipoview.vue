<script setup>
import { usePokedexStore } from '@/stores/pokedex'

const store = usePokedexStore()
</script>

<template>
  <div class="div">

    <h2>Mi equipo Pokemon</h2>

    <div v-if="store.equipoPersonal.length === 0">
      <h3>No hay Pokemones en el equipo</h3>
    </div>

    <ul>
      <li v-for="p in store.equipoPersonal" :key="p.name">
        {{ p.name }}
        <button @click="store.quitarDelEquipo(p.name)">Quitar del equipo</button>
      </li>
    </ul>

  </div>
</template>
<style scoped>
.div{border:2px solid blue; padding:10px; margin:10px;}
</style>
