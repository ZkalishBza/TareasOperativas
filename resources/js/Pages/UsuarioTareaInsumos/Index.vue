<template>
  <app-layout>
    <template #header>
      <h2 class="font-semibold text-xl text-gray-800 leading-tight text-center md:text-left">
       📋 Mis tareas 
      </h2>
    </template>

    <div class="max-w-4xl mx-auto p-4">
      <h2 class="text-lg mb-4 font-semibold text-gray-700">
        Listado de mis tareas: {{ fechaActual }}
      </h2>
<!-- 📱 VISTA TARJETAS EN CELULAR -->
<div class="grid gap-3 md:hidden">
  <div
    v-for="tarea in tareas"
    :key="tarea.id"
    class="bg-white p-4 rounded-xl shadow hover:shadow-lg transition border border-gray-200"
  >
    <h3 class="text-base font-bold text-gray-800 mb-2">
      {{ tarea.titulo }}
    </h3>

    <div class="text-sm text-gray-600 space-y-1">
      <p><span class="font-semibold">Unidad:</span> {{ tarea.usuario_tareas[0]?.usuario?.unidad?.nombre }}</p>
      <p><span class="font-semibold">Hora:</span> {{ tarea.usuario_tareas[0]?.fecha_hora.split(' ')[1].slice(0,5) }}</p>
      <p>
        <span class="font-semibold">Estado:</span>
        <span
          class="px-2 py-0.5 rounded text-white text-xs"
          :class="{
            'bg-gray-500': tarea.usuario_tareas[0]?.status == 'Sin Tomar',
            'bg-blue-600': tarea.usuario_tareas[0]?.status == 'Tarea Tomada',
            'bg-green-600': tarea.usuario_tareas[0]?.status == 'Tarea Finalizada'
          }"
        >
          {{ tarea.usuario_tareas[0]?.status }}
        </span>
      </p>
    </div>

    <button
      @click="abrirModal(tarea)"
      class="mt-3 bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
    >
      Ver Detalles
    </button>
  </div>
</div>

<!-- Tabla Tareas -->
 <div class="hidden md:block">
  <div class="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-xl">
    <h1 class="text-xl font-semibold mb-4 text-gray-700">Listado de Tareas</h1>

    <div class="overflow-x-auto rounded-lg border border-gray-200">
      <table class="min-w-full text-sm text-left">
        <thead class="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
          <tr>
            <th class="px-4 py-2 border">Tarea</th>
            <th class="px-4 py-2 border">Unidad</th>
            <th class="px-4 py-2 border">Hora</th>
            <th class="px-4 py-2 border">Estado</th>
            <th class="px-4 py-2 border text-center">Acciones</th>
          </tr>
        </thead>
        
        <tbody>
          <tr
            v-for="tarea in tareas"
            :key="tarea.id"
            class="hover:bg-gray-50 transition"
          >
            <td class="px-4 py-2 border">{{ tarea.titulo }}</td>

            <td class="px-4 py-2 border">
              {{ tarea.usuario_tareas[0]?.usuario?.unidad?.nombre }}
            </td>

            <td class="px-4 py-2 border">
              {{ tarea.usuario_tareas[0]?.fecha_hora.split(' ')[1].slice(0,5) }}
            </td>

            <td class="px-4 py-2 border">
              {{ tarea.usuario_tareas[0]?.status }}
            </td>

            <td class="px-4 py-2 border text-center space-x-2">

              <!-- Detalles -->
              <button
                @click="abrirModal(tarea)"
                class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition shadow"
              >
                🔍 Ver Detalles
              </button>

          

            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

    </div>

    <!-- MODAL DETALLES -->
    <div
      v-if="modalAbierto"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative max-h-[90vh] overflow-auto animate-fade-in-up"
      >
        <button @click="cerrarModal" class="absolute top-3 right-3 text-gray-600 hover:text-gray-800 text-lg font-bold">
          ✕
        </button>

        <h3 class="text-2xl font-bold text-center text-gray-800 mb-4">
          {{ tareaSeleccionada?.titulo || '' }}
        </h3>

        <table class="min-w-full text-sm mb-6 border border-gray-200 rounded">
          <thead class="bg-gray-100">
            <tr>
              <th class="border px-2 py-1">Detalle</th>
              <th class="border px-2 py-1">Descripción</th>
              <th class="border px-2 py-1">Imagen</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="detalle in tareaSeleccionada.detalles" :key="detalle.id">
              <td class="border px-2 py-1">{{ detalle.detalle }}</td>
              <td class="border px-2 py-1">{{ detalle.descripcion || '—' }}</td>
              <td class="border px-2 py-1 text-center">
                <img
                  v-if="detalle.img"
                  :src="`/storage/${detalle.img}`"
                  class="w-20 h-20 object-cover mx-auto rounded border"
                />
                <span v-else class="text-gray-400 italic">Sin imagen</span>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Botones acción -->
        <div class="flex flex-col gap-3 items-center">
          <button
            v-if="statusTarea=='Sin Tomar'"
            @click="tomarTarea(usuarioTareaId)"
            class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition w-full"
          >
            ▶ Tomar tarea
          </button>

          <label
            v-if="statusTarea=='Tarea Tomada'"
            for="upload-global"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 w-full text-center"
          >
            📸 Subir Evidencia
          </label>
          <input type="file" id="upload-global" class="hidden" accept="image/*" capture="environment" @change="subirEvidencia($event)" />

          <button
            v-if="statusTarea=='Tarea Tomada'"
            @click="abrirModalInsumos"
            class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition w-full"
          >
            ➕ Añadir Insumos
          </button>

          <button
            v-if="statusTarea=='Tarea Tomada'"
            @click="finalizarTarea(usuarioTareaId)"
            class="bg-emerald-600 text-black px-4 py-2 rounded-lg hover:bg-emerald-700 w-full flex items-center justify-center gap-2"
          >
            ✅ Finalizar tarea
          </button>

          <span v-if="statusTarea=='Tarea Finalizada'" class="text-gray-500 italic">
            ✔ Tarea finalizada
          </span>

          <button @click="cerrarModal" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 w-full">
            Cerrar
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL INSUMOS -->
    <div v-if="modalInsumoAbierto" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div class="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-2xl relative overflow-auto max-h-[90vh] animate-fade-in-up">

        <button @click="cerrarModalInsumos" class="absolute top-2 right-2 text-gray-600 hover:text-gray-800 text-xl font-bold">
          ✕
        </button>

        <h3 class="text-2xl font-bold text-center text-gray-800 mb-3">{{ tareaSeleccionada?.titulo }}</h3>

        <div v-if="insumosTarea.length" class="mb-4">
          <h4 class="font-semibold mb-2">Insumos asignados:</h4>
          <div v-for="item in insumosTarea" :key="item.id" class="flex justify-between items-center p-2 border rounded-lg mb-1 bg-gray-50">
            <span class="font-medium">{{ item.insumo.nombre }}</span>
            <span class="text-gray-600 mx-2">x {{ item.cantidad }}</span>
            <button @click="eliminarInsumo(item.id)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-sm rounded-md">
              🗑 Eliminar
            </button>
          </div>
        </div>

        <h4 class="font-semibold mb-2">Agregar insumos:</h4>

        <div v-for="(nuevo, index) in insumosSeleccionados" :key="index" class="flex gap-2 mb-1 items-center">
          <select v-model="nuevo.insumo_id" class="border rounded px-2 py-1 flex-1">
            <option disabled value="">Seleccione insumo</option>
            <option v-for="insumo in insumos" :key="insumo.id" :value="insumo.id">{{ insumo.nombre }}</option>
          </select>

          <input type="number" v-model.number="nuevo.cantidad" min="1" class="border rounded px-2 py-1 w-24"/>

          <button @click="insumosSeleccionados.splice(index,1)" class="bg-red-500 text-white px-2 py-1 rounded">
            ❌
          </button>
        </div>

        <button @click="insumosSeleccionados.push({insumo_id:'', cantidad:1})" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full mb-3">
          ➕ Agregar otro insumo
        </button>

        <div class="flex gap-2 justify-end">
          <button @click="guardarInsumos" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Guardar</button>
          <button @click="cerrarModalInsumos" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600">Cerrar</button>
        </div>

      </div>
    </div>

  </app-layout>
</template>





<script>
import AppLayout from '@/Layouts/AppLayout'
import { Inertia } from '@inertiajs/inertia'
import axios from 'axios'

export default {
  props: {
    tareas: Array,
    insumos: Array,
  },
  components: {
    AppLayout,
  },
  data() {
    return {
      modalAbierto: false,
      modalInsumoAbierto:false,
      tareaSeleccionada: null,
      usuarioTareaId: null,
      statusTarea : null,
       insumosTarea: [],            
    insumosSeleccionados: [],    
    }
  },
  computed: {
  fechaActual() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0') // +1 porque los meses van 0-11
    const day = String(now.getDate()).padStart(2, '0')
    return `${day}-${month}-${year}`
  }
},
  methods: {
    abrirModal(tarea) {
    
      // Guardar el usuario_tarea_id (el primero por ahora)
  this.usuarioTareaId = tarea.usuario_tareas[0]?.id || null;
   
  this.statusTarea= tarea.usuario_tareas[0].status
    // Traer la tarea usuarioTarea detalles actualizados desde el backend
    axios.get(route('usuarioTarea.getDetalles', { id: tarea.id }))

      .then(res => {
       
        this.tareaSeleccionada = res.data.tarea;
       this.modalAbierto = true;
        
      })
      .catch(err => {
        console.error('Error al cargar los detalles:', err);
        // Si falla, usar los datos locales
        this.tareaSeleccionada = tarea;
      });
  },
   abrirModalInsumos() {
  this.modalInsumoAbierto = true;

  axios.get(route('usuarioTarea.obtenerInsumos', { id: this.usuarioTareaId }))
    .then(res => {
      this.insumosTarea = res.data.insumos;
    })
    .catch(() => {
      this.insumosTarea = [];
    });

  this.insumosSeleccionados = [{ insumo_id: '', cantidad: 1 }];
}
,
cerrarModalInsumos() {
  this.modalInsumoAbierto = false;
},
  guardarInsumos() {
  if (!this.insumosSeleccionados.length) return alert('Agrega al menos uno');

  Inertia.post(route('usuarioTarea.guardarInsumos'), {
    usuario_tarea_id: this.usuarioTareaId,
    insumos: this.insumosSeleccionados,
  }, {
    onSuccess: () => {
      this.insumosTarea.push(
        ...this.insumosSeleccionados.map(n => ({
          insumo: this.insumos.find(i => i.id === n.insumo_id),
          cantidad: n.cantidad
        }))
      );

      this.insumosSeleccionados = [{ insumo_id: '', cantidad: 1 }];

      alert('✅ Guardado');
    },
    onError: () => alert('❌ Error al guardar')
  });
},

eliminarInsumo(pivoteId) {
  console.log(this.insumosTarea);
  console.log("pivoteId");
  if (!confirm('¿Eliminar este insumo?')) return;

  Inertia.post(route('usuarioTarea.eliminarInsumo'), { id: pivoteId }, {
    onSuccess: () => {
      this.insumosTarea = this.insumosTarea.filter(i => i.id !== pivoteId);
      
      alert('✅ Insumo eliminado');
     
    },
    onError: () => alert('❌ Error al eliminar el insumo')
  });
  console.log(this.insumosTarea);
}
,

    cerrarModal() {
      this.modalAbierto = false
      this.tareaSeleccionada = null
    },
     tomarTarea(usuarioTareaId) {
      Inertia.post(
        route('usuarioTarea.iniciarTarea', { id: usuarioTareaId }), // ✅ pasamos el id aquí
        { usuario_tarea_id: usuarioTareaId }, // datos adicionales que tu controlador necesite
        {
          onSuccess: () => {
            alert('✅ Tarea iniciada');
            this.statusTarea='Tarea Tomada'
            this.usuarioTareaId = usuarioTareaId;
            this.recargarDetalle(this.usuarioTareaId);
            
          },
          onError: () => alert('❌ Error al iniciar la tarea')
        }
      );
    },

    
  // Subir evidencia
  async subirEvidencia(event) {
    if (!this.usuarioTareaId) {
      alert('Primero debes tomar la tarea');
      return;
    }

    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('imagen', file);
    formData.append('usuario_tarea_id', this.usuarioTareaId);

    // Se usa Inertia para POST
    Inertia.post(route('usuarioTarea.subir'), formData, {
      onSuccess: () => {
        alert('📸 Evidencia subida');
        // Aquí podrías refrescar los detalles
        this.recargarDetalle(this.usuarioTareaId);

      },
      onError: () => alert('❌ Error al subir la evidencia'),
    });
  },


  finalizarTarea(usuarioTareaId) {
      Inertia.post(
        route('usuarioTarea.finalizar', { id: usuarioTareaId }), // ✅ pasamos el id aquí
        { usuario_tarea_id: usuarioTareaId }, // datos adicionales que tu controlador necesite
        {
          onSuccess: () => {
            alert('🕒 Tarea finalizada');
            this.statusTarea='Tarea Finalizada'
            this.usuarioTareaId = usuarioTareaId;
            this.recargarDetalle(this.usuarioTareaId);
            
          },
          onError: () => alert('❌ Error al finalizar la tarea')
        }
      );
    },
   
    recargarDetalle(usuarioDetalleId) {
      axios.get(route('usuarioTarea.getDetalles', { id: this.tareaSeleccionada.id }))
        .then(res => {
          this.tareaSeleccionada.detalles = res.data.tarea.detalles;
          
        })
        .catch(err => console.error(err));
    }
  }
}
</script>

<style scoped>
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up { animation: fade-in-up .25s ease-out; }
</style>