<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { usePokedexStore } from '@/stores/pokedex'

const props = defineProps({
  pokemon: Object
}) 
const store = usePokedexStore()
const detalles = ref(null)

async function cargarDetalles() {
  const res = await axios.get(props.pokemon.url)
  detalles.value = res.data
}

onMounted(cargarDetalles)
</script>

<template>
  <div class="div">

    <h3>{{ pokemon.name }}</h3>

    <div v-if="detalles">

      <img :src="detalles.sprites.front_default" />

      <p>
        Tipos:
        <h5 v-for="t in detalles.types" :key="t.type.name">
          {{ t.type.name }}
        </h5>
      </p>

      <p>
        Habilidades:
        <h5 v-for="h in detalles.abilities" :key="h.ability.name">
          {{ h.ability.name }}
        </h5>
      </p>

      <button @click="store.agregarAlEquipo(pokemon)">Agregar al equipo</button>

    </div>

  </div>
</template>
<style scoped>
.div{
    border:1px solid black; padding:10px; margin:10px; width:200px;
}
</style>