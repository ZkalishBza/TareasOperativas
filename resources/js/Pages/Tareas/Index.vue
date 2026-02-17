<template>
  <app-layout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight flex items-center gap-2">
        📋 Tareas de {{ unidad.nombre }}
      </h2>
    </template>

    <!-- Header Actions -->
    <div class="py-4 max-w-4xl mx-auto flex gap-3">
      <button @click="abrirModal" class="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
        ➕ Nueva Tarea
      </button>
      <button @click="abrirListadoModal" class="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
        📦 Lista Tareas
      </button>
    </div>

    <!-- Table -->
    <div class="max-w-4xl mx-auto p-4 bg-white shadow rounded-lg">
      <table class="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead class="bg-gray-100 text-gray-700 text-xs uppercase">
          <tr>
            <th class="border px-4 py-2">Título</th>
            <th class="border px-4 py-2">Descripción</th>
            <th class="border px-4 py-2">Manual</th>
            <th class="border px-4 py-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="tarea in tareas"
            :key="tarea.id"
            class="hover:bg-gray-50"
          >
            <td class="border px-4 py-2 font-medium">{{ tarea.titulo }}</td>
            <td class="border px-4 py-2 text-gray-600">{{ tarea.descripcion }}</td>
            <td class="border px-4 py-2">
              <a
                v-if="tarea.manual"
                :href="`/storage/${tarea.manual}`"
                target="_blank"
                class="text-blue-600 underline hover:opacity-80"
              >
                📄 Ver Manual
              </a>
              <span v-else class="text-gray-400">—</span>
            </td>
            <td class="border px-4 py-2 text-center space-x-2">
              <button @click="abrirModal(tarea)" class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Editar ✏️</button>
              <button @click="verDetalle(unidad.id, tarea.id)" class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"> Detalles 👁️</button>
              <button @click="desactivar(tarea.id)" class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">Eliminar 🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Nueva/Editar Tarea -->
    <div
      v-if="modalAbierto"
      class="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
    >
      <div class="bg-white rounded-xl shadow-xl w-96 p-6">
        <h3 class="text-lg font-semibold mb-4 text-gray-700">
          {{ tareaActual?.id ? 'Editar Tarea' : 'Nueva Tarea' }}
        </h3>

        <tarea-form
          :tarea="tareaActual"
          :unidad-id="unidad.id"
          :submit-text="tareaActual?.id ? 'Actualizar' : 'Guardar'"
          @cancel="cerrarModal"
          @submitted="cerrarModal"
        />
      </div>
    </div>

    <!-- Modal Listado -->
    <Listado
      :tareas="todasLasTareas"
      :abierto="modalListadoAbierto"
      :unidad="unidad"
      @cancel="cerrarListadoModal"
      @seleccionadas="guardarSeleccion"
    />
  </app-layout>
</template>
<script>
import AppLayout from '@/Layouts/AppLayout'
import TareaForm from '@/Components/Tareas/TareaForm.vue'
import Listado from '@/Components/Tareas/Listado.vue'
import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
    unidad: Object,
    tareas: Array,
    todasLasTareas: Array 
  },
  components: { AppLayout, TareaForm,Listado },
  data() {
    return {
      modalAbierto: false,
      tareaActual: null,
      modalListadoAbierto: false
    }
  },
  methods: {
   verDetalle(unidadid,tareaId) {
   
    this.$inertia.get(route('unidades.tareas.detalles.index', [unidadid, tareaId]));
},
     abrirListadoModal() {
    
    this.modalListadoAbierto = true
  },
  cerrarListadoModal() {
    this.modalListadoAbierto = false
  },
    guardarSeleccion(tareasSeleccionadas) {
    Inertia.post(route('tareas.agregar-multiples', this.unidad.id), { tareas: tareasSeleccionadas })
    this.cerrarListadoModal()
},
    abrirModal(tarea = null) {
      this.tareaActual = tarea ? { ...tarea } : { titulo: '', descripcion: '', activa: true,manual: null }
      this.modalAbierto = true
    },
    cerrarModal() {
      this.modalAbierto = false
      this.tareaActual = null
    },
    desactivar(id) {
      if (confirm('¿Estás seguro de desactivar esta tarea?')) {
        Inertia.delete(route('unidades.tareas.destroy', [this.unidad.id, id]))
      }
    },
   
  }
}
</script>
