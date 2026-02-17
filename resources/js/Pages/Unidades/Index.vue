<template>
  <app-layout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight flex items-center gap-2">
        🏢 Unidades
      </h2>
    </template>

    <!-- Header actions -->
    <div class="py-6 max-w-5xl mx-auto flex justify-end">
      <button
        @click="abrirModal()"
        class="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 px-4 py-2 rounded-xl shadow-md transition"
      >
        ➕ Nueva Unidad
      </button>
    </div>
<div class="max-w-6xl mx-auto p-4 bg-white shadow rounded-xl">
  <h1 class="text-2xl font-semibold mb-4 text-gray-800">🏢 Listado de Unidades</h1>

  <div class="overflow-x-auto">
    <table class="min-w-full text-left border border-gray-200 rounded-xl text-sm text-gray-700">
      <thead class="bg-gray-100">
        <tr>
          <th class="border px-4 py-2 font-semibold">Nombre</th>
          <th class="border px-4 py-2 font-semibold">Teléfono</th>
          <th class="border px-4 py-2 font-semibold">Latitud</th>
          <th class="border px-4 py-2 font-semibold">Longitud</th>
          <th class="border px-4 py-2 font-semibold text-center">Logo</th>
          <th class="border px-4 py-2 font-semibold text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="unidad in unidades"
          :key="unidad.id"
          class="hover:bg-gray-50 transition duration-150"
        >
          <td class="border px-4 py-2 font-medium">{{ unidad.nombre }}</td>
          <td class="border px-4 py-2">{{ unidad.telefono }}</td>
          <td class="border px-4 py-2">{{ unidad.latitud }}</td>
          <td class="border px-4 py-2">{{ unidad.longitud }}</td>
          <td class="border px-4 py-2 text-center">
            <img
              v-if="unidad.logo"
              :src="`/storage/${unidad.logo}`"
              alt="Logo de la unidad"
              class="h-10 w-10 mx-auto object-contain rounded"
            />
            <span v-else class="text-gray-400 italic">Sin logo</span>
          </td>

          <td class="border px-4 py-2 text-center">
            <div class="flex justify-center gap-2">
              <!-- Editar -->
              <button
                @click="abrirModal(unidad)"
                class="bg-yellow-500 text-white px-3 py-1 rounded-md text-sm hover:bg-yellow-600 shadow transition"
              >
                ✏️ Editar
              </button>

              <!-- Ver tareas -->
              <button
                @click="verTareas(unidad.id)"
                class="bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700 shadow transition"
              >
                ✅ Tareas
              </button>

              <!-- Eliminar -->
              <button
                @click="eliminar(unidad.id)"
                class="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 shadow transition"
              >
                🗑️ Eliminar
              </button>
            </div>
          </td>
        </tr>

        <!-- Mensaje si no hay unidades -->
        <tr v-if="unidades.length === 0">
          <td colspan="6" class="text-center py-4 text-gray-500 italic">
            No hay unidades registradas
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


    <!-- Modal -->
    <div
      v-if="modalAbierto"
      class="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50 transition"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl w-96 p-6 relative animate-fade-slide"
      >
        <button
          @click="cerrarModal"
          class="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-xl"
        >
          ✕
        </button>

        <h3 class="text-lg font-semibold mb-4 text-gray-700">
          {{ unidadActual?.id ? 'Editar Unidad' : 'Nueva Unidad' }}
        </h3>

        <unidad-form
          :unidad="unidadActual"
          :submit-text="unidadActual?.id ? 'Actualizar' : 'Guardar'"
          @cancel="cerrarModal"
          @submitted="cerrarModal"
        />
      </div>
    </div>
  </app-layout>
</template>


<script>
import AppLayout from '@/Layouts/AppLayout'
import UnidadForm from '@/Components/Unidades/UnidadForm.vue'
import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
    unidades: Array,
    
  },
  components: {
    AppLayout,
    UnidadForm,
     
  },
  data() {
    return {
      modalAbierto: false,
      unidadActual: null,
     
    }
  },
  methods: {
 
  abrirModal(unidad = null) {
    this.unidadActual = unidad
      ? { ...unidad }
      : { nombre: '', telefono: '', latitud: '', longitud: '', logo: null }
    this.modalAbierto = true
  },
  cerrarModal() {
    this.modalAbierto = false
  },
  eliminar(id) {
    if (confirm('¿Estás seguro de eliminar esta unidad?')) {
      Inertia.delete(route('unidades.destroy', id))
    }
  },
    verTareas(unidadId) {
    this.$inertia.get(route('unidades.tareas.index', unidadId))
  }
 
}

}
</script>
<style>
.animate-fade-slide {
  animation: fadeSlide .25s ease-out;
}

@keyframes fadeSlide {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
