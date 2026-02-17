<template>
  <app-layout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight">
       📦 Insumos
      </h2>
    </template>

    <!-- Header + Botón -->
    <div class="py-4 max-w-5xl mx-auto flex justify-between items-center px-4">
      <h1 class="text-xl font-semibold text-gray-700"></h1>

      <button
        @click="abrirModal()"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm transition flex items-center gap-2"
      >
        ➕ Crear Insumo
      </button>
    </div>
<div class="max-w-6xl mx-auto p-4 bg-white shadow rounded-xl">
  <h1 class="text-2xl font-semibold mb-4 text-gray-800">📦 Listado de Insumos</h1>

  <div class="overflow-x-auto">
    <table class="min-w-full text-left border border-gray-200 rounded-xl text-sm text-gray-700">
      <thead class="bg-gray-100">
        <tr>
          <th class="border px-4 py-2 font-semibold">Insumo</th>
          <th class="border px-4 py-2 font-semibold">Descripción</th>
          <th class="border px-4 py-2 font-semibold text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="insumo in insumos"
          :key="insumo.id"
          class="hover:bg-gray-50 transition duration-150"
        >
          <td class="border px-4 py-2 font-medium">{{ insumo.nombre }}</td>
          <td class="border px-4 py-2">{{ insumo.descripcion }}</td>
          <td class="border px-4 py-2 text-center">
            <div class="flex justify-center gap-2">
              <button
                @click="abrirModal(insumo)"
                class="bg-yellow-500 text-white px-3 py-1 rounded-md text-sm hover:bg-yellow-600 shadow transition"
              >
                ✏️ Editar
              </button>
              <button
                @click="eliminar(insumo.id)"
                class="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 shadow transition"
              >
                🗑️ Eliminar
              </button>
            </div>
          </td>
        </tr>

        <!-- Fila vacía si no hay insumos -->
        <tr v-if="insumos.length === 0">
          <td colspan="3" class="text-center py-4 text-gray-500 italic">
            No hay insumos registrados
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


    <!-- Modal -->
    <div v-if="modalAbierto" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative animate-fade-in">

        <!-- Botón cerrar -->
        <button
          @click="cerrarModal"
          class="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>

        <h3 class="text-xl font-semibold text-gray-800 mb-4">
          {{ insumoActual?.id ? 'Editar Insumo' : 'Nuevo Insumo' }}
        </h3>

        <insumos-form
          :insumo="insumoActual"
          :submitText="insumoActual?.id ? 'Actualizar' : 'Guardar'"
          @cancel="cerrarModal"
          @submitted="cerrarModal"
        />
      </div>
    </div>
  </app-layout>
</template>



<script>
import AppLayout from '@/Layouts/AppLayout'
import insumosForm from '@/Components/Insumos/insumosForm.vue'

import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
    insumos: Array,
    
  },
  components: {
    AppLayout,
    insumosForm 
  },
  data() {
    return {
      modalAbierto: false,
      insumoActual: null
    }
  },
  methods: {
    abrirModal(insumo = null) {
      this.insumoActual = insumo
        ? { ...insumo }
        : { nombre: '', descripcion: '' }
      this.modalAbierto = true
    },
    cerrarModal() {
      this.modalAbierto = false
    },
    eliminar(id) {
      if (confirm('¿Estás seguro de eliminar este insumo?')) {
        Inertia.delete(route('insumos.destroy', id))
      }
    }
  }
}
</script>
