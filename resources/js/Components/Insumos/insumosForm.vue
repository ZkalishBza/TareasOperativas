<template>
  <form @submit.prevent="submit" enctype="multipart/form-data" class="space-y-5">
    
    <!-- Insumo -->
    <div>
      <label class="block font-medium text-gray-700 mb-1">Insumo</label>
      <input 
        type="text" 
        v-model="form.nombre" 
        class="w-full px-3 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="Ej. Pintura, Tornillo..."
      />
      <p v-if="errors.nombre" class="text-red-500 text-sm mt-1">{{ errors.nombre }}</p>
    </div>

    <!-- Descripción -->
    <div>
      <label class="block font-medium text-gray-700 mb-1">Descripción</label>
      <textarea
        v-model="form.descripcion"
        rows="3"
        class="w-full px-3 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="Descripción del insumo"
      ></textarea>
      <p v-if="errors.descripcion" class="text-red-500 text-sm mt-1">{{ errors.descripcion }}</p>
    </div>

    <!-- Botones -->
    <div class="flex justify-end gap-3 pt-2">
      <button 
        type="button" 
        @click="$emit('cancel')" 
        class="px-4 py-2 rounded-lg border bg-white hover:bg-gray-50 transition text-gray-600"
      >
        Cancelar
      </button>

      <button 
        type="submit" 
        class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-sm"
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
    insumo: Object,
    submitText: {
      type: String,
      default: 'Guardar'
    }
    
  },
  data() {
    return {
      form: {
        nombre: this.insumo?.nombre || '',
        descripcion: this.insumo?.descripcion || '',
        password: ''
      },
      errors: {}
    }
  },
  methods: {
    submit() {
      this.errors = {}

      // Validaciones simples
      if (!this.form.nombre) this.errors.nombre = 'El nombre es obligatorio.'
      if (!this.form.descripcion) this.errors.descripcion = 'El correo es obligatorio.'

      const data = new FormData()
      data.append('nombre', this.form.nombre)
      data.append('descripcion', this.form.descripcion)
      
      

      if (this.insumo?.id) {
        data.append('_method', 'PUT')
        Inertia.post(route('insumos.update', this.insumo.id), data, {
          forceFormData: true,
          onSuccess: () => this.$emit('submitted')
        })
      } else {
        Inertia.post(route('insumos.store'), data, {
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
