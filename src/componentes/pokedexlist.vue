<script setup>
import { onMounted } from 'vue'
import { usePokedexStore } from '@/stores/pokedex'
import PokemonCard from './pokemoncard.vue'

const store = usePokedexStore()

onMounted(() => {
  store.cargarPokemon()
})
</script>

<template>
  <div>

    <h1>Pokemones</h1>

    <input type="text" placeholder="Buscar Pokemon:" v-model="store.busqueda"/>

    <div>
      <PokemonCard v-for="pokemon in store.pokemonFiltrados" :key="pokemon.name" :pokemon="pokemon"/>
    </div>

  </div>
</template>
