<template>
  <div v-if="abierto" class="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
    <div class="bg-white rounded-lg shadow-lg w-96 p-6">
      <h3 class="text-lg font-semibold mb-4">Selecciona los detalles a agregar</h3>

      <div class="max-h-64 overflow-y-auto">
        <div v-for="(detalle, index) in detalles" :key="index" class="flex items-center mb-2">
          <input type="checkbox" v-model="detallesSeleccionados" :value="detalle" class="mr-2" />
          <span>{{ detalle.detalle }}</span>
        </div>
      </div>

      <div class="flex justify-end mt-4 space-x-2">
        <button @click="$emit('cancel')" class="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400">Cancelar</button>
        <button @click="guardarSeleccion" class="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Agregar</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    detalles: Array,
    abierto: Boolean,
    tarea: Object,
    unidad: Object
  },
  data() {
    return {
      detallesSeleccionados: []
    }
  },
  methods: {
    guardarSeleccion() {
      this.$emit('seleccionadas', this.detallesSeleccionados)
    }
  }
}
</script>
