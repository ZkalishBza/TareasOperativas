<template>
  <transition name="fade">
    <div
      v-if="abierto"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <!-- Card -->
      <div
        class="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 transform transition-all animation-slide-up border border-gray-100"
      >
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-semibold text-gray-800 flex items-center gap-2">
            ✅ Seleccionar tareas
          </h3>
          <button
            @click="$emit('cancel')"
            class="text-gray-500 hover:text-gray-800 text-lg"
          >
            ✕
          </button>
        </div>

        <!-- Task List -->
        <div class="max-h-64 overflow-y-auto space-y-2 pr-1 custom-scroll">
          <label
            v-for="tarea in tareas"
            :key="tarea.id"
            class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition"
          >
            <input
              type="checkbox"
              v-model="tareasSeleccionadas"
              :value="tarea.id"
              class="h-4 w-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span class="text-gray-700">{{ tarea.titulo }}</span>
          </label>
        </div>

        <!-- Buttons -->
        <div class="flex justify-end mt-5 gap-2">
          <button
            @click="$emit('cancel')"
            class="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 transition font-medium"
          >
            Cancelar
          </button>

          <button
            @click="guardarSeleccion"
            class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition font-medium shadow-sm"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
  tareas: Array,
  abierto: Boolean,
  unidad: Object
},
  data() {
    return {
      tareasSeleccionadas: []
    }
  },
  methods: {
    guardarSeleccion() {
      this.$emit('seleccionadas', this.tareasSeleccionadas)
    }
  }
}
</script>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity .25s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Scroll bonito */
.custom-scroll::-webkit-scrollbar {
  width: 6px;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background: #b5b5b5;
  border-radius: 8px;
}
.custom-scroll::-webkit-scrollbar-track {
  background: #f1f1f1;
}
</style>