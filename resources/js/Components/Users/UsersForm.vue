<template>
  <form @submit.prevent="submit" enctype="multipart/form-data" class="space-y-4">
    <!-- Nombre -->
    <div>
      <label class="block text-sm font-semibold text-gray-700 mb-1">Nombre</label>
      <input
        type="text"
        v-model="form.name"
        class="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
        placeholder="Nombre completo"
      />
      <p v-if="errors.name" class="text-red-500 text-xs">{{ errors.name }}</p>
    </div>

    <!-- Correo -->
    <div>
      <label class="block text-sm font-semibold text-gray-700 mb-1">Correo</label>
      <input
        type="email"
        v-model="form.email"
        class="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
        placeholder="correo@empresa.com"
      />
      <p v-if="errors.email" class="text-red-500 text-xs">{{ errors.email }}</p>
    </div>

    <!-- Rol -->
    <div>
      <label class="block text-sm font-semibold text-gray-700 mb-1">Rol</label>
      <select
        v-model="form.role_id"
        class="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
      >
        <option disabled value="">Seleccione un rol</option>
        <option v-for="rol in roles" :key="rol.id" :value="rol.id">
          {{ rol.nombre }}
        </option>
      </select>
      <p v-if="errors.role_id" class="text-red-500 text-xs">{{ errors.role_id }}</p>
    </div>

    <!-- Unidad -->
    <div>
      <label class="block text-sm font-semibold text-gray-700 mb-1">Unidad</label>
      <select
        v-model="form.unidad_id"
        class="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
      >
        <option disabled value="">Seleccione una unidad</option>
        <option v-for="unidad in unidades" :key="unidad.id" :value="unidad.id">
          {{ unidad.nombre }}
        </option>
      </select>
      <p v-if="errors.unidad_id" class="text-red-500 text-xs">{{ errors.unidad_id }}</p>
    </div>

    <!-- Contraseña -->
    <div>
      <label class="block text-sm font-semibold text-gray-700 mb-1">Contraseña</label>
      <input
        type="password"
        v-model="form.password"
        class="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
        placeholder="••••••••"
      />
      <p v-if="errors.password" class="text-red-500 text-xs">{{ errors.password }}</p>
    </div>

    <!-- Botones -->
    <div class="flex justify-end gap-2 pt-3">
      <button
        type="button"
        @click="$emit('cancel')"
        class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
      >
        Cancelar
      </button>
      <button
        type="submit"
        class="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 shadow"
      >
        {{ submitText }}
      </button>
    </div>
  </form>
</template>
<script>
import { Inertia } from '@inertiajs/inertia'


export default {
  props: {
    user: Object,
    roles: { // <-- roles como prop
      type: Array,
      default: () => []
    },
    unidades: { // <-- roles como prop
      type: Array,
      default: () => []
    },
    submitText: {
      type: String,
      default: 'Guardar'
    }
  },
  data() {
    return {
      form: {
        name: this.user?.name || '',
        email: this.user?.email || '',
        role_id: this.user?.role_id || '',
        unidad_id: this.unidad_id || '',
        password: ''
      },
      errors: {}
    }
  },
  methods: {
    submit() {
      this.errors = {}

      // Validaciones simples
      if (!this.form.name) this.errors.name = 'El nombre es obligatorio.'
      if (!this.form.email) this.errors.email = 'El correo es obligatorio.'
      if (!this.form.role_id) this.errors.role_id = 'El rol es obligatorio.'
      if (!this.form.unidad_id) this.errors.unidad_id = 'La unidad es obligatoria.'
      if (Object.keys(this.errors).length > 0) return

      const data = new FormData()
      data.append('name', this.form.name)
      data.append('email', this.form.email)
      data.append('role_id', this.form.role_id)
      data.append('unidad_id', this.form.unidad_id)
      
      if (this.form.password) data.append('password', this.form.password)

      if (this.user?.id) {
        data.append('_method', 'PUT')
        Inertia.post(route('user.update', this.user.id), data, {
          forceFormData: true,
          onSuccess: () => this.$emit('submitted')
        })
      } else {
        Inertia.post(route('user.store'), data, {
          forceFormData: true,
          onSuccess: () => this.$emit('submitted')
        })
      }
    }
  }
}
</script>
