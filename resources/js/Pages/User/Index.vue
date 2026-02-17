<template>
  <app-layout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight flex items-center gap-2">
        👤 Usuarios del sistema
      </h2>
    </template>

    <!-- Acciones -->
    <div class="py-4 max-w-6xl mx-auto flex justify-end">
      <button
        @click="abrirModal()"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium shadow hover:bg-blue-700 transition flex items-center gap-2"
      >
        ➕ Crear Usuario
      </button>
    </div>

    <!-- Tabla -->
    <div class="max-w-6xl mx-auto p-4 bg-white shadow rounded-xl">
      <h1 class="text-2xl font-semibold mb-4 text-gray-800">📋 Listado de Usuarios</h1>

      <div class="overflow-x-auto">
        <table class="min-w-full text-left border border-gray-200 rounded-xl">
          <thead class="bg-gray-100">
            <tr>
              <th class="border px-4 py-2 font-semibold">Nombre</th>
              <th class="border px-4 py-2 font-semibold">Email</th>
              <th class="border px-4 py-2 font-semibold">Rol</th>
              <th class="border px-4 py-2 font-semibold text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in users"
              :key="user.id"
              class="hover:bg-gray-50"
            >
              <td class="border px-4 py-2">{{ user.name }}</td>
              <td class="border px-4 py-2">{{ user.email }}</td>
              <td class="border px-4 py-2">{{ user.rol_nombre }}</td>
              <td class="border px-4 py-2 text-center">
                <div class="flex justify-center gap-2">
                  <button
                    @click="abrirModal(user)"
                    class="bg-yellow-500 text-white px-3 py-1 rounded-md text-sm hover:bg-yellow-600 shadow"
                  >
                    ✏️ Editar
                  </button>
                  <button
                    @click="eliminar(user.id)"
                    class="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 shadow"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </td>
            </tr>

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
      class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center backdrop-blur-sm z-50 p-4"
    >
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative animate-fadeIn">
        
        <button
          @click="cerrarModal"
          class="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-lg"
        >
          ✕
        </button>

        <h3 class="text-xl font-bold mb-4 text-gray-800">
          {{ usuarioActual?.id ? '✏️ Editar Usuario' : '➕ Nuevo Usuario' }}
        </h3>

        <users-form
          :user="usuarioActual"
          :roles="roles"
          :unidades="unidades"
          :submit-text="usuarioActual?.id ? 'Actualizar' : 'Guardar'"
          @cancel="cerrarModal"
          @submitted="cerrarModal"
        />
      </div>
    </div>
  </app-layout>
</template>



<script>
import AppLayout from '@/Layouts/AppLayout'
import UsersForm from '@/Components/Users/UsersForm.vue'

import { Inertia } from '@inertiajs/inertia'

export default {
  props: {
    users: Array,
    roles: Array, 
    UsersTareaForm: Array, 
    unidades: Array,
  },
  components: {
    AppLayout,
    UsersForm 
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
        : { name: '', email: '', role_id: '', password: '' }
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
  from { opacity: 0; transform: scale(.95); }
  to { opacity: 1; transform: scale(1); }
}
</style>