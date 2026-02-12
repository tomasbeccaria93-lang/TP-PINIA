import { defineStore } from 'pinia'
import axios from 'axios'

export const usePokedexStore = defineStore('pokedex', {

  state: () => ({
    listaPokemon: [],
    equipoPersonal: [],
    busqueda: ''
  }),

  actions: {

    async cargarPokemon() {
      const res = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151')
      this.listaPokemon = res.data.results
    },

    agregarAlEquipo(pokemon) {
      if (!this.equipoPersonal.find(p => p.name === pokemon.name)) {
        this.equipoPersonal.push(pokemon)
      }  
    },

    quitarDelEquipo(nombre) {
      this.equipoPersonal = this.equipoPersonal.filter(p => p.name !== nombre)
    }

  },

  getters: {
    pokemonFiltrados(state) {
      return state.listaPokemon.filter(p =>
        p.name.includes(state.busqueda.toLowerCase())
      )
    }
  }

})
