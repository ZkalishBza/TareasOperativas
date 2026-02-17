<template>
  <form @submit.prevent="submit">
    <div class="mb-4">
      <label class="block mb-1">Titulo</label>
      <input type="text" v-model="form.titulo" class="border p-2 w-full" />
      <p v-if="errors.titulo" class="text-red-500 text-sm">{{ errors.titulo }}</p>
    </div>

    <div class="mb-4">
      <label class="block mb-1">Descripción</label>
      <textarea v-model="form.descripcion" class="border p-2 w-full"></textarea>
      <p v-if="errors.descripcion" class="text-red-500 text-sm">{{ errors.descripcion }}</p>
    </div>

    
    <div class="mb-4">
      <label class="block mb-1">Manual (PDF o Word)</label>
      <input type="file" @change="handleFile" class="border p-2 w-full" />
      <div v-if="form.manualPreview">
        <p class="mt-2">Archivo seleccionado: {{ form.manual }}</p>
      </div>
    </div>

    <div class="flex justify-end space-x-2">
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded">Cancelar</button>
      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded">{{ submitText }}</button>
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
