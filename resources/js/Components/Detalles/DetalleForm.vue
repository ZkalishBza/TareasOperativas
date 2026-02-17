<template>
  <div class="w-full max-w-xl mx-auto">
    <form @submit.prevent="submit" class="bg-white shadow-md rounded-xl p-6 space-y-5">

      <h2 class="text-xl font-semibold text-gray-800 border-b pb-2">
        {{ submitText }} Detalle
      </h2>

      <!-- Detalle -->
      <div>
        <label class="block text-gray-700 font-semibold mb-1">Detalle</label>
        <input
          v-model="form.detalle"
          type="text"
          class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Título del detalle"
          required
        />
      </div>

      <!-- Descripción -->
      <div>
        <label class="block text-gray-700 font-semibold mb-1">Descripción</label>
        <textarea
          v-model="form.descripcion"
          rows="4"
          class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe el detalle"
        ></textarea>
      </div>

      <!-- Imagen -->
      <div>
        <label class="block text-gray-700 font-semibold mb-1">Imagen Tarea</label>
        
        <div
          class="border border-dashed rounded-lg p-4 text-center hover:bg-gray-50 cursor-pointer"
          @click="$refs.fileInput.click()"
        >
          <span class="text-sm text-gray-500">Haz clic para seleccionar imagen</span>
          <input type="file" @change="handleFile" ref="fileInput" class="hidden" accept="image/*" />
        </div>

        <!-- Vista previa -->
        <div v-if="form.imgPreview" class="mt-3 flex justify-center">
          <img :src="form.imgPreview" class="w-40 h-40 object-cover rounded-lg border shadow" />
        </div>
        <div v-else-if="detalle?.img" class="mt-3 flex justify-center">
          <img :src="`/storage/${detalle.img}`" class="w-40 h-40 object-cover rounded-lg border shadow" />
        </div>
      </div>

      <!-- Botones -->
      <div class="flex justify-end gap-3 pt-3 border-t">
        <button @click="$emit('cancel')" type="button"
          class="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700">
          Cancelar
        </button>
        <button type="submit"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow font-medium">
          {{ submitText }}
        </button>
      </div>

    </form>
  </div>
</template>


<script>
import { Inertia } from "@inertiajs/inertia";

export default {
  props: {
    detalle: Object,
    unidadId: Number,
    tareaId: Number,
    submitText: {
      type: String,
      default: "Guardar",
    },
  },

  data() {
    return {
      form: {
        detalle: this.detalle?.detalle || "",
        descripcion: this.detalle?.descripcion || "",
        tarea_id: this.tareaId,
        img: null,
        imgPreview: null,
      },
    };
  },

  methods: {
    handleFile(event) {
      const file = event.target.files[0];
      if (file) {
        this.form.img = file;
        this.form.imgPreview = URL.createObjectURL(file);
      }
    },

    submit() {
      if (!this.tareaId || !this.unidadId) {
        console.error("Faltan parámetros para la ruta:", this.unidadId, this.tareaId);
        return;
      }

      // Construimos FormData (para enviar archivos)
      const formData = new FormData();
      formData.append("detalle", this.form.detalle);
      formData.append("descripcion", this.form.descripcion);
      formData.append("tarea_id", this.tareaId);

      if (this.form.img) {
        formData.append("img", this.form.img);
      }

      // Determinar si es creación o edición
      const routeParams = {
        unidad: this.unidadId,
        tarea: this.tareaId,
      };

      if (this.detalle && this.detalle.id) {
        routeParams.detalle = this.detalle.id;
        formData.append("_method", "PUT"); // Laravel espera PUT
      }

      Inertia.post(
        route(
          this.detalle?.id
            ? "unidades.tareas.detalles.update"
            : "unidades.tareas.detalles.store",
          routeParams
        ),
        formData,
        {
          forceFormData: true,
          preserveScroll: true,
          onSuccess: () => this.$emit("submitted"),
        }
      );
    },
  },
};
</script>
