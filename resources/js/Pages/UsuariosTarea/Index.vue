<template>
  <app-layout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight text-center md:text-left">
       📋 Asignar tareas
      </h2>
    </template>
    <br>
<div class="max-w-6xl mx-auto p-4 bg-white shadow rounded-xl">
  <h1 class="text-2xl font-semibold mb-4 text-gray-800">📋 Usuarios del Sistema</h1>

  <div class="overflow-x-auto">
    <table class="min-w-full text-left border border-gray-200 rounded-xl">
      <thead class="bg-gray-100">
        <tr>
          <th class="border px-4 py-2 font-semibold">Nombre</th>
          <th class="border px-4 py-2 font-semibold">Email</th>
          <th class="border px-4 py-2 font-semibold">Unidad</th>
          <th class="border px-4 py-2 font-semibold text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="user in users"
          :key="user.id"
          class="hover:bg-gray-50 transition duration-150"
        >
          <td class="border px-4 py-2">{{ user.name }}</td>
          <td class="border px-4 py-2">{{ user.email }}</td>
          <td class="border px-4 py-2">{{ user.unidad }}</td>
          <td class="border px-4 py-2 text-center">
            <div class="flex justify-center">
              <button
                @click="abrirModal(user)"
                class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm shadow transition"
              >
                📝 Asignar tareas
              </button>
            </div>
          </td>
        </tr>

        <!-- Mensaje si no hay usuarios -->
        <tr v-if="users.length === 0">
          <td colspan="4" class="text-center py-4 text-gray-500 italic">
            No hay usuarios registrados
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


    <!-- Modal -->
    <div 
      v-if="modalAbierto"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4"
    >
      <div 
        class="bg-white rounded-xl shadow-xl w-full max-w-5xl max-h-[90vh] overflow-auto p-6 relative animate-fadeIn"
      >
        <button 
          @click="cerrarModal" 
          class="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          ✕
        </button>

        <h3 class="text-xl font-semibold mb-4 text-gray-800 text-center">
          Asignar tareas a: 
          <span class="text-blue-600">{{ usuarioActual?.name }}</span>
        </h3>

        <calendar-form
          :user="usuarioActual"
          :loggedUserId="userId"
          :tareas="tareasUnidad"
          submit-text="Guardar"
          @cancel="cerrarModal"
          @submitted="cerrarModal"
        />
      </div>
    </div>

  </app-layout>
</template>

<script>
import AppLayout from '@/Layouts/AppLayout'
import Calendarform from '@/Components/UsuariosTarea/Calendar.vue'
import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
    users: Array,
    roles: Array, // <-- pasamos los roles desde el backend
    tareasUnidad: Array,
    userId:  Number,
    
  },
  components: {
    AppLayout,
    'calendar-form': Calendarform 
  },
  data() {
    return {
      modalAbierto: false,
      usuarioActual: null
    }
  },
  methods: {
    abrirModal(user = null) {
     
      this.usuarioActual = user
        ? { ...user }
        : { name: '', email: '', unidad_id: '', password: '' }
      this.modalAbierto = true
    },
    cerrarModal() {
      this.modalAbierto = false
    },
    eliminar(id) {
      if (confirm('¿Estás seguro de eliminar este usuario?')) {
        Inertia.delete(route('user.destroy', id))
      }
    }
  }
}
</script>
<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn { animation: fadeIn .2s ease-out; }
</style>