<template>
  <app-layout>
    <template #header>
      <div class="flex items-center justify-between">
        <h2 class="font-semibold text-2xl text-gray-800 leading-tight">
          Tareas
        </h2>
      </div>
    </template>

    <div class="max-w-6xl mx-auto py-6 px-4">

      <div class="bg-white shadow-md rounded-lg p-4">
        <h1 class="text-xl font-bold mb-4 text-gray-700">Listado de Unidades</h1>

        <!-- Contenedor para scroll horizontal -->
        <div class="overflow-x-auto">
          <table class="min-w-full border-collapse w-full">
            <thead>
              <tr class="bg-gray-100 text-gray-700 uppercase text-sm tracking-wider">
                <th class="px-4 py-3 text-left">Tarea</th>
                <th class="px-4 py-3 text-left">Unidad</th>
                <th class="px-4 py-3 text-left">Empleado</th>
                <th class="px-4 py-3 text-left">Fecha</th>
                <th class="px-4 py-3 text-left">Asignador</th>
                <th class="px-4 py-3 text-left">Hora inicio</th>
                <th class="px-4 py-3 text-left">Hora fin</th>
                <th class="px-4 py-3 text-center">Acciones</th>
              </tr>

              <!-- ✅ FILA DE FILTROS -->
              <tr class="bg-white border-b text-xs">
                <th class="px-2 py-1">
                  <input v-model="filtroTarea" type="text" placeholder="Filtrar tarea" class="w-full border px-2 py-1 rounded" />
                </th>
                <th class="px-2 py-1">
                  <input v-model="filtroUnidad" type="text" placeholder="Filtrar unidad" class="w-full border px-2 py-1 rounded" />
                </th>
                <th class="px-2 py-1">
                  <input v-model="filtroEmpleado" type="text" placeholder="Filtrar empleado" class="w-full border px-2 py-1 rounded" />
                </th>
                <th class="px-2 py-1">
                 <input 
              v-model="filtroFecha" 
              type="date" 
              class="w-full border px-2 py-1 rounded"
              @change="filtrarPorFecha"
            />
                </th>
                <th class="px-2 py-1">
                  <input v-model="filtroAsignador" type="text" placeholder="Filtrar asignador" class="w-full border px-2 py-1 rounded" />
                </th>
                <th class="px-2 py-1"></th>
                <th class="px-2 py-1"></th>
                <th class="px-2 py-1 text-center">
                  <button @click="limpiarFiltros" class="bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300">
                    ✖
                  </button>
                </th>
              </tr>
            </thead>  

            <tbody class="text-gray-600 text-sm">
              <tr 
                v-for="tarea in tareasFiltradas" 
                :key="tarea.id" 
                class="border-b hover:bg-gray-50 transition"
              >
                <td class="px-4 py-2">{{ tarea.tarea.titulo }}</td>
                <td class="px-4 py-2">{{ tarea.tarea.unidad.nombre }}</td>
                <td class="px-4 py-2">{{ tarea.usuario.name }}</td>
                <td class="px-4 py-2">{{ tarea.fecha_hora }}</td>
                <td class="px-4 py-2">{{ tarea.asignador.name }}</td>
                <td class="px-4 py-2">{{ tarea.tarea_inicio }}</td>
                <td class="px-4 py-2">{{ tarea.tarea_fin }}</td>

                <td class="px-4 py-2 text-center space-x-2">
                <!--  <button
                    @click="abrirModalInsumos(tarea)"
                    class="px-3 py-1 rounded bg-yellow-500 text-white text-sm font-semibold hover:bg-yellow-600 transition"
                    >
                    Insumos
                    </button>-->
              
  <div class="flex items-center justify-center gap-2">
    
    <button 
      @click="abrirModalEvidencias(tarea)"
      class="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
    >
      Evidencias
    </button>

    <button 
      @click="cerrarTarea(tarea)"
      class="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
    >
      Cerrar
    </button>

  </div>


                </td>
              </tr>
            </tbody>
          </table>
        </div>


<!-- Modal Insumos -->
<div 
  v-if="modalInsumosAbierto"
  class="fixed inset-0 flex items-center justify-center z-50"
>
  <!-- Fondo oscuro -->
  <div 
    class="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
    @click="cerrarModalInsumos()"
  ></div>

  <!-- Contenedor del modal -->
  <div 
    class="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 animation-slide-up border border-gray-200"
  >
    <!-- Header -->
    <div class="flex justify-between items-center border-b pb-3 mb-4">
      <h2 class="text-lg font-bold text-gray-800 flex items-center gap-2">
        📦 Insumos Usados
      </h2>
      <button 
        @click="cerrarModalInsumos()"
        class="text-gray-500 hover:text-gray-700 text-xl font-semibold"
      >
        ✕
      </button>
    </div>

    <!-- Tabla bonita -->
    <div class="overflow-x-auto">
      <table class="min-w-full text-sm">
        <thead>
          <tr class="bg-gray-100 text-gray-700 text-xs uppercase tracking-wide">
            <th class="px-4 py-2 text-left rounded-tl-lg">Insumo</th>
            <th class="px-4 py-2 text-left rounded-tr-lg">Cantidad</th>
          </tr>
        </thead>

        <tbody>
          <tr 
            v-for="insumo in tareaSeleccionada.insumos"
            :key="insumo.id"
            class="border-b hover:bg-gray-50 transition"
          >
            <td class="px-4 py-2">
              {{ insumo.insumo?.nombre }}
            </td>
            <td class="px-4 py-2">
              <span class="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">
                {{ insumo.cantidad }}
              </span>
            </td>
          </tr>

          <!-- Si no hay insumos -->
          <tr v-if="tareaSeleccionada.insumos.length === 0">
            <td colspan="2" class="text-center py-4 text-gray-500 italic">
              No hay insumos registrados
            </td>
          </tr>

        </tbody>
      </table>
    </div>

    <!-- Footer -->
    <div class="mt-5 flex justify-end">
      <button 
        @click="cerrarModalInsumos()"
        class="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition font-semibold"
      >
        Cerrar
      </button>
    </div>

  </div>
</div>




<!-- Modal Evidencias -->
<div 
  v-if="modalEvidenciasAbierto"
  class="fixed inset-0 flex items-center justify-center z-50"
>
  <div 
    class="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
    @click="cerrarModalEvidencias()"
  ></div>

  <div class="relative bg-white w-full max-w-2xl p-5 rounded-2xl shadow-xl animation-slide-up border border-gray-200">

    <!-- Header -->
    <div class="flex justify-between items-center mb-3 border-b pb-2">
      <h2 class="text-lg font-bold text-gray-800">
        📸 Evidencias
      </h2>
      <button @click="cerrarModalEvidencias()" class="text-gray-600 hover:text-gray-900 text-xl">
        ✕
      </button>
    </div>

    <!-- Slider -->
    <div class="relative flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden h-72">

      <!-- Botón Abrir Imagen -->
      <a 
        v-if="tareaEvidenciaSeleccionada?.evidencias[evidenciaIndex]"
        :href="'/storage/' + tareaEvidenciaSeleccionada.evidencias[evidenciaIndex].url"
        target="_blank"
        @click.stop
        class="absolute top-2 right-2 bg-white/80 hover:bg-white text-gray-800 px-3 py-1 text-xs rounded shadow"
      >
        Abrir
      </a>

      <!-- Imagen -->
      <img 
        v-if="tareaEvidenciaSeleccionada?.evidencias[evidenciaIndex]"
        :src="'/storage/' + tareaEvidenciaSeleccionada.evidencias[evidenciaIndex].url"
        class="max-h-full object-contain transition-all duration-300"
      />

      <!-- Prev -->
      <button 
        @click.stop="prevEvidencia"
        class="absolute left-2 bg-white/70 hover:bg-white text-gray-700 font-bold px-2 py-1 rounded-full shadow"
      >
        ‹
      </button>

      <!-- Next -->
      <button 
        @click.stop="nextEvidencia"
        class="absolute right-2 bg-white/70 hover:bg-white text-gray-700 font-bold px-2 py-1 rounded-full shadow"
      >
        ›
      </button>

    </div>

    <!-- Indicadores -->
    <div class="mt-3 text-center text-gray-600 text-sm">
      {{ evidenciaIndex + 1 }} / {{ tareaEvidenciaSeleccionada.evidencias.length }}
    </div>

  </div>
</div>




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
    tareas: Array,
    
  },
  components: {
    AppLayout,
    UnidadForm,
     
  },
  data() {
   return {
    modalInsumosAbierto: false,
    tareaSeleccionada: null,
    modalEvidenciasAbierto: false,
    tareaEvidenciaSeleccionada: null,
    evidenciaIndex: 0,
       filtroTarea: "",
    filtroUnidad: "",
    filtroEmpleado: "",
    filtroFecha: "",
    filtroAsignador: ""
  
  }
  },
  computed: {
  tareasFiltradas() {
    return this.tareas.filter(t => 
      t.tarea.titulo.toLowerCase().includes(this.filtroTarea.toLowerCase()) &&
      t.tarea.unidad.nombre.toLowerCase().includes(this.filtroUnidad.toLowerCase()) &&
      t.usuario.name.toLowerCase().includes(this.filtroEmpleado.toLowerCase()) &&
      (this.filtroFecha === "" || t.fecha_hora.startsWith(this.filtroFecha)) &&
      t.asignador.name.toLowerCase().includes(this.filtroAsignador.toLowerCase())
    );
  }
},
  methods: {
filtrarPorFecha() {
  Inertia.get(route('dashboardTarea'), { fecha: this.filtroFecha }, { preserveState: true });
},
    limpiarFiltros() {
    this.filtroTarea = "";
    this.filtroUnidad = "";
    this.filtroEmpleado = "";
    this.filtroFecha = "";
    this.filtroAsignador = "";
  },
 
  abrirModalInsumos(tarea) {
    this.tareaSeleccionada = tarea;
    this.modalInsumosAbierto = true;
  },
  cerrarModalInsumos() {
    this.modalInsumosAbierto = false;
    this.tareaSeleccionada = null;
  },

   abrirModalEvidencias(tarea) {
    this.tareaEvidenciaSeleccionada = tarea;
    this.evidenciaIndex = 0;
    this.modalEvidenciasAbierto = true;
  },
  cerrarModalEvidencias() {
    this.modalEvidenciasAbierto = false;
    this.tareaEvidenciaSeleccionada = null;
  },
  nextEvidencia() {
    if (!this.tareaEvidenciaSeleccionada) return;
    const total = this.tareaEvidenciaSeleccionada.evidencias.length;
    this.evidenciaIndex = (this.evidenciaIndex + 1) % total;
  },
  prevEvidencia() {
    if (!this.tareaEvidenciaSeleccionada) return;
    const total = this.tareaEvidenciaSeleccionada.evidencias.length;
    this.evidenciaIndex = (this.evidenciaIndex - 1 + total) % total;
  }
  
 
}

}


</script>


<style>


.animation-slide-up {
  animation: slideUp .25s ease-out;
}
@keyframes slideUp {
  0% { transform: translateY(20px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
</style>