<template>
  <form @submit.prevent="submit" enctype="multipart/form-data" class="space-y-5">

    <!-- Nombre -->
    <div>
      <label class="block mb-1 font-medium text-gray-700">Nombre</label>
      <input
        type="text"
        v-model="form.nombre"
        class="w-full border rounded-xl p-3 focus:ring focus:ring-blue-300 focus:outline-none"
        placeholder="Nombre de la unidad"
      />
      <p v-if="errors.nombre" class="text-red-500 text-sm mt-1">{{ errors.nombre }}</p>
    </div>

    <!-- Logo -->
    <div>
      <label class="block mb-1 font-medium text-gray-700">Logo</label>
      <input
        type="file"
        @change="handleFile"
        class="w-full border rounded-xl p-3 focus:ring focus:ring-blue-300 focus:outline-none bg-white"
      />

      <!-- Preview -->
      <div v-if="form.logoPreview" class="mt-2">
        <img
          :src="form.logoPreview"
          class="h-20 w-20 object-cover rounded-lg border shadow-sm"
        />
      </div>

      <p v-if="errors.logo" class="text-red-500 text-sm mt-1">{{ errors.logo }}</p>
    </div>

    <!-- Telefono -->
    <div>
      <label class="block mb-1 font-medium text-gray-700">Teléfono</label>
      <input
        type="text"
        v-model="form.telefono"
        class="w-full border rounded-xl p-3 focus:ring focus:ring-blue-300 focus:outline-none"
        placeholder="Ej. 3312345678"
      />
      <p v-if="errors.telefono" class="text-red-500 text-sm mt-1">{{ errors.telefono }}</p>
    </div>

    <!-- Latitud -->
    <div>
      <label class="block mb-1 font-medium text-gray-700">Latitud</label>
      <input
        type="number"
        step="any"
        v-model="form.latitud"
        class="w-full border rounded-xl p-3 focus:ring focus:ring-blue-300 focus:outline-none"
        placeholder="Latitud GPS"
      />
      <p v-if="errors.latitud" class="text-red-500 text-sm mt-1">{{ errors.latitud }}</p>
    </div>

    <!-- Longitud -->
    <div>
      <label class="block mb-1 font-medium text-gray-700">Longitud</label>
      <input
        type="number"
        step="any"
        v-model="form.longitud"
        class="w-full border rounded-xl p-3 focus:ring focus:ring-blue-300 focus:outline-none"
        placeholder="Longitud GPS"
      />
      <p v-if="errors.longitud" class="text-red-500 text-sm mt-1">{{ errors.longitud }}</p>
    </div>

    <!-- Buttons -->
    <div class="flex justify-end gap-3 pt-2">

      <button
        type="button"
        @click="$emit('cancel')"
        class="px-4 py-2 rounded-xl border bg-gray-100 hover:bg-gray-200 transition"
      >
        Cancelar
      </button>

      <button
        type="submit"
        class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow transition"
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
    unidad: Object,
    submitText: {
      type: String,
      default: 'Guardar'
    }
  },
  data() {
    return {
      form: {
        ...this.unidad,
        logoPreview: this.unidad?.logo ? `/storage/${this.unidad.logo}` : null,
        logo: null
      },
      errors: {} // <-- aquí guardamos los errores
    }
  },
  methods: {
    handleFile(event) {
      this.form.logo = event.target.files[0]
      this.form.logoPreview = URL.createObjectURL(this.form.logo)
    },
    submit() {
  this.errors = {}

  // Validaciones simples
  if (!this.form.nombre) this.errors.nombre = 'El nombre es obligatorio.'
  if (!this.form.telefono) this.errors.telefono = 'El teléfono es obligatorio.'
  if (!this.form.latitud && this.form.latitud !== 0) this.errors.latitud = 'La latitud es obligatoria.'
  if (!this.form.longitud && this.form.longitud !== 0) this.errors.longitud = 'La longitud es obligatoria.'

  // Si hay errores, no enviamos el formulario
  if (Object.keys(this.errors).length > 0) return

  // Preparar FormData
  const data = new FormData()
  data.append('nombre', this.form.nombre)
  data.append('telefono', this.form.telefono)
  data.append('latitud', this.form.latitud)
  data.append('longitud', this.form.longitud)
  if (this.form.logo) data.append('logo', this.form.logo)

  if (this.unidad?.id) {
    data.append('_method', 'PUT')
    Inertia.post(route('unidades.update', this.unidad.id), data, {
      forceFormData: true,
      onSuccess: () => this.$emit('submitted')
    })
  } else {
    Inertia.post(route('unidades.store'), data, {
      forceFormData: true,
      onSuccess: () => this.$emit('submitted')
    })
  }
}
}
}
</script>

<style>
input {
  transition: all 0.2s ease;
}
</style>
