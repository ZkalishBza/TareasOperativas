<template>
  <form @submit.prevent="submit" class="space-y-5">
    <!-- Título -->
    <div>
      <label class="block font-medium text-gray-700 mb-1">Título</label>
      <input
        type="text"
        v-model="form.titulo"
        class="w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
        placeholder="Escribe el título de la tarea"
      />
      <p v-if="errors.titulo" class="text-red-500 text-sm mt-1">{{ errors.titulo }}</p>
    </div>

    <!-- Descripción -->
    <div>
      <label class="block font-medium text-gray-700 mb-1">Descripción</label>
      <textarea
        v-model="form.descripcion"
        rows="4"
        class="w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
        placeholder="Describe la tarea"
      ></textarea>
      <p v-if="errors.descripcion" class="text-red-500 text-sm mt-1">{{ errors.descripcion }}</p>
    </div>

    <!-- Manual -->
    <div>
      <label class="block font-medium text-gray-700 mb-1">Manual (PDF o Word)</label>
      
      <label
        class="flex items-center gap-3 cursor-pointer p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
      >
        📎
        <span class="text-gray-700">Seleccionar archivo</span>
        <input
          type="file"
          class="hidden"
          @change="handleFile"
          accept=".pdf,.doc,.docx"
        />
      </label>

      <div v-if="form.manualPreview || form.manual" class="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
        📄  
        <span class="text-blue-700 text-sm truncate">{{ form.manual || 'Archivo cargado' }}</span>
      </div>
    </div>

    <!-- Acciones -->
    <div class="flex justify-end space-x-2 pt-2">
      <button
        type="button"
        @click="$emit('cancel')"
        class="px-4 py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-100 transition font-medium"
      >
        Cancelar
      </button>

      <button
        type="submit"
        class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-medium shadow-sm"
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
  tarea: {
    type: Object,
    default: () => ({ titulo: '', descripcion: '' })
  },
  unidadId: Number,
  submitText: {
    type: String,
    default: 'Guardar'
  }
},
  data() {
    return {
       form: {
        titulo: this.tarea?.titulo || '',
        descripcion: this.tarea?.descripcion || '',
        manual: null,
        manualPreview: this.tarea?.manual ? `/storage/${this.tarea.manual}` : null,
      },
      errors: {}
    }
  },
  methods: {
    handleFile(event) {
      this.form.manual = event.target.files[0]
      this.form.manualPreview = this.form.manual
    },
    submit() {
  this.errors = {}

  if (!this.form.titulo) this.errors.titulo = 'El título es obligatorio.'

  if (Object.keys(this.errors).length > 0) return

  const data = new FormData()
  data.append('titulo', this.form.titulo)
  data.append('descripcion', this.form.descripcion)
  if (this.form.manual) data.append('manual', this.form.manual)

  if (this.tarea?.id) {
    data.append('_method', 'PUT')
    Inertia.post(
      route('unidades.tareas.update', [this.tarea.unidad_id, this.tarea.id]),
      data,
      { forceFormData: true, onSuccess: () => this.$emit('submitted') }
    )
  } else {
    Inertia.post(
      route('unidades.tareas.store', this.unidadId),
      data,
      { forceFormData: true, onSuccess: () => this.$emit('submitted') }
    )
  }
},

  }
}
</script>
