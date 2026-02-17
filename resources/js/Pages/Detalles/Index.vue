<template>
  <app-layout>
    <!-- Header -->
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight">
        Detalles de (Unidad: {{ unidad.nombre }})
      </h2>
    </template>

    <!-- Actions -->
    <div class="py-4 max-w-5xl mx-auto flex flex-wrap gap-3">
      <button @click="abrirModal" class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow">
        ➕ Nuevo Detalle
      </button>
     <!-- <button @click="abrirListadoDetalles" class="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow">
        📋 Agregar desde listado
      </button> -->
    </div>

    <!-- Table -->
    <div class="max-w-5xl mx-auto p-4 bg-white rounded-xl shadow">
      <h3 class="text-xl font-semibold text-gray-700 mb-4">Listado de Detalles</h3>
      <table class="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead class="bg-gray-50 text-gray-700">
          <tr>
            <th class="border px-4 py-2 text-left">Nombre</th>
            <th class="border px-4 py-2 text-left">Descripción</th>
            <th class="border px-4 py-2 text-center">Imagen</th>
            <th class="border px-4 py-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody class="text-gray-700">
          <tr v-for="detalle in detalles" :key="detalle.id" class="hover:bg-gray-50">
            <td class="border px-4 py-2">{{ detalle.detalle }}</td>
            <td class="border px-4 py-2">{{ detalle.descripcion }}</td>
            <td class="border px-4 py-2 text-center">
              <img v-if="detalle.img" :src="`/storage/${detalle.img}`" class="h-14 w-14 object-cover rounded-lg shadow-sm mx-auto" />
              <span v-else class="text-gray-400 italic">Sin imagen</span>
            </td>
            <td class="border px-4 py-2 text-center space-x-2">
              <button @click="editarDetalle(detalle)" class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm shadow">✏️ Editar</button>
              <button @click="desactivarDetalle(detalle.id)" class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm shadow">🛑 Desactivar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Form -->
    <div v-if="modalAbierto" class="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50">
      <div class="bg-white rounded-xl shadow-2xl w-96 p-6 border border-gray-200 animate-fade-in">
        <h3 class="text-lg font-semibold text-gray-700 mb-4">
          {{ detalleActual?.id ? 'Editar Detalle' : 'Nuevo Detalle' }}
        </h3>

        <detalle-form
          :detalle="detalleActual"
          :tareaId="tarea.id"
          :unidad-id="unidad.id"
          :submit-text="detalleActual?.id ? 'Actualizar' : 'Guardar'"
          @cancel="cerrarModal"
          @submitted="cerrarModal"
        />
      </div>
    </div>

    <!-- Selector de Detalles -->
    <ListadoDetalles
      :detalles="todosLosDetalles"
      :abierto="modalDetallesAbierto"
      :tarea="tarea"
      :unidad="unidad"
      @cancel="cerrarModalDetalles"
      @seleccionadas="guardarSeleccionDetalles"
    />

  </app-layout>
</template>

<script>
import AppLayout from '@/Layouts/AppLayout'
import ListadoDetalles from '@/Components/Detalles/ListadoDetalles.vue'


import DetalleForm from '@/Components/Detalles/DetalleForm.vue'
import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
    unidad: Object,
    tarea: Object,
     detalles: {
    type: Array,
    default: () => []
  },
    
  },
  components: { AppLayout, DetalleForm ,ListadoDetalles},
  data() {
    return {
        modalAbierto: false,
    detalleActual: null,
    modalDetallesAbierto: false,
    todosLosDetalles: [], 
    }
  },
  methods: {
    abrirListadoDetalles() {
    this.modalDetallesAbierto = true
  },
  cerrarModalDetalles() {
    this.modalDetallesAbierto = false
  },
  guardarSeleccionDetalles(detallesSeleccionados) {
    Inertia.post(
      route('detalles.agregar-multiples', [this.unidad.id, this.tarea.id]),
      { detalles: detallesSeleccionados }
    )
    this.cerrarModalDetalles()
  },
   abrirModal(detalle ) {
    console.log(detalle);
  this.detalleActual = detalle
    ? { ...detalle, tarea_id: detalle.tarea_id } // ⚠️ incluye id y tarea_id
    : { detalle: '', descripcion: '', tarea_id: this.tarea.id }
  
  this.modalAbierto = true
},
    cerrarModal() {
      this.modalAbierto = false
      this.detalleActual = null
    },
    desactivarDetalle(id) {
      

      if(confirm('¿Seguro de desactivar este detalle?')) {
    Inertia.delete(route('unidades.tareas.detalles.destroy', [id,this.unidad.id, this.tarea.id]))
  }

    },
    editarDetalle(detalle) {
      this.abrirModal(detalle)
    }
  }
}
</script>
