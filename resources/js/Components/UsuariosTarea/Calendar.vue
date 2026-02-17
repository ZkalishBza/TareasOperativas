<template>
  <div class="flex h-full">
    <!-- Panel izquierdo -->
    <div
      ref="tareasContainer"
      class="w-1/3 p-4 border-r bg-white rounded-lg shadow-lg overflow-auto"
      style="max-height: 80vh"
    >
      <h3 class="text-lg font-semibold mb-4">Tareas disponibles</h3>
      <ul>
        <li
          v-for="tarea in tareas"
          :key="tarea.id"
          :data-id="tarea.id"
          class="external-task"
          :data-event="JSON.stringify({ title: tarea.titulo, duration: '01:00', tarea_id: tarea.id })"
        >
          {{ tarea.titulo }}
        </li>
      </ul>

      <!-- Repetir tarea en días específicos -->
      <div class="mt-6 border-t pt-4">
        <h4 class="font-semibold mb-2">Repetir tarea</h4>
        <div class="flex flex-wrap gap-2">
          <label
            v-for="(day, i) in daysOfWeek"
            :key="i"
            class="flex items-center space-x-1"
          >
            <input type="checkbox" v-model="selectedDays" :value="day.value" />
            <span>{{ day.label }}</span>
          </label>
        </div>
       
      </div>

      <div class="mt-4 border-t pt-4">
        <label class="flex items-center space-x-2">
          <input type="checkbox" v-model="actualizarTodasPorNombre" />
          <span class="text-gray-700">Actualizar todas las tareas con el mismo nombre</span>
          
        </label>
         <small class="text-gray-500 block mt-1">*Aplica cuando arrastras la tarea(vista en week)</small>
      </div>
    </div>

    <!-- Calendario -->
    <div class="w-2/3 p-4 relative">
      <full-calendar
        ref="calendar"
        :plugins="calendarPlugins"
        :events="events"
        :header="calendarHeader"
        :editable="true"
        :droppable="true"
        :eventDurationEditable="true"
        @eventReceive="handleExternalEvent"
        @eventClick="openEventOptions"
        @eventDrop="handleEventDrop"
      />

      <!-- Modal interno para editar o eliminar -->
      <div
        v-if="eventModalVisible"
        class="absolute inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50"
      >
        <div class="bg-white p-6 rounded shadow-lg w-96 relative">
          <h3 class="text-lg font-semibold mb-4">Opciones de tarea</h3>
          <p class="mb-4"><strong>{{ selectedEvent?.title }}</strong></p>

          <label class="block mb-2">Cambiar título:</label>
          <input
            v-model="selectedEventTitle"
            type="text"
            class="w-full border p-2 rounded mb-4"
          />

          <div class="flex justify-end space-x-2">
            <button
              @click="updateEventTitle"
              class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Guardar
            </button>
            <button
              @click="deleteEvent"
              class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Eliminar
            </button>
            <button
              @click="closeEventModal"
              class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import FullCalendar from '@fullcalendar/vue'
import dayGridPlugin from '@fullcalendar/daygrid'
import axios from 'axios'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin, { Draggable } from '@fullcalendar/interaction'
import { View } from '@fullcalendar/core'

export default {
  components: { FullCalendar },

  props: {
    user: Object,
    tareas: { type: Array, default: () => [] },
    loggedUserId: { type: Number, required: true }
  },

  data() {
    return {
      events: [],
      mostrarCheckbox: false,
      actualizarTodasPorNombre: false,
      calendarPlugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      calendarHeader: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      },
      selectedDays: [],
      daysOfWeek: [
        { label: 'Lun', value: 1 },
        { label: 'Mar', value: 2 },
        { label: 'Mié', value: 3 },
        { label: 'Jue', value: 4 },
        { label: 'Vie', value: 5 },
        { label: 'Sáb', value: 6 },
        { label: 'Dom', value: 0 }
      ],
      eventModalVisible: false,
      selectedEvent: null,
      selectedEventTitle: ''
    }
  },

  mounted() {
    new Draggable(this.$refs.tareasContainer, {
      itemSelector: '.external-task',
      eventData: (eventEl) => JSON.parse(eventEl.dataset.event)
    })
    this.cargarEventos()
  },

  methods: {
    async cargarEventos() {
      try {
        const response = await axios.get(`/usuarios_tareaActual/${this.user.id}`)
        const eventos = response.data

        if (!Array.isArray(eventos)) {
          console.error('El backend no devolvió un array:', eventos)
          return
        }

        this.events = eventos.map(evento => ({
          id: evento.id,
          title: evento.tarea_nombre,
          start: evento.fecha_hora,
          extendedProps: {
            tarea_id: evento.tarea_id,
            usuario_id: evento.usuario_id,
            asignador_id: evento.asignador_id,
            usuario_tarea_id: evento.id
          }
        }))
      } catch (error) {
        console.error('Error cargando eventos:', error)
      }
    },

    handleExternalEvent(info) {
      const tareaId = info.event.extendedProps.tarea_id || info.event.id
      const tareaObj = this.tareas.find(t => t.id === tareaId)
      const titulo = tareaObj ? tareaObj.titulo : info.event.title

      const baseEvent = {
        title: titulo,
        start: info.event.start,
        allDay: false,
        duration: info.event.duration || '01:00',
        tarea_id: tareaId
      }

      const guardarEvento = (fecha) => {
        axios.post('/usuarios_tarea', {
          tarea_id: tareaId,
          usuario_id: this.user.id,
          asignador_id: this.loggedUserId,
          fecha_hora: fecha
        })
        .then(res => {
          const newId = res.data.id || Date.now()
          this.events.push({
            id: newId,
            title: titulo,
            start: fecha,
            allDay: false,
            extendedProps: { tarea_id: tareaId, usuario_tarea_id: newId }
          })
        })
        .catch(err => console.error(err))
      }

      if (this.selectedDays.length > 0) {
        const startDate = new Date(info.event.start)
        this.selectedDays.forEach(day => {
          const clone = new Date(startDate)
          const diff = day - startDate.getDay()
          clone.setDate(startDate.getDate() + (diff >= 0 ? diff : diff + 7))
          guardarEvento(clone)
        })
      } else {
        guardarEvento(baseEvent.start)
      }
      this.cargarEventos();
      this.$emit('tarea-asignada', {
        user: this.user,
        tarea: { title: titulo },
        fecha: info.event.start
      })
    },

    openEventOptions(info) {
      this.selectedEvent = info.event
      this.selectedEventTitle = info.event.title
      this.eventModalVisible = true
    },

    closeEventModal() {
      this.eventModalVisible = false
      this.selectedEvent = null
      this.selectedEventTitle = ''
    },

    updateEventTitle() {
      if (!this.selectedEvent) return
      const oldTitle = this.selectedEvent.title
      const newTitle = this.selectedEventTitle.trim()
      if (newTitle === '') return

      this.events.forEach(e => {
        if (e.title === oldTitle) e.title = newTitle
      })

      this.closeEventModal()
    },

    deleteEvent() {
      if (!this.selectedEvent) return

      const tareaId = this.selectedEvent.extendedProps.tarea_id
      const usuarioId = this.user.id
      const eventId = this.selectedEvent.id
      const title = this.selectedEvent.title
      const startTime = new Date(this.selectedEvent.start).getTime()

      this.events = this.events.filter(e => {
        return !(e.title === title && new Date(e.start).getTime() === startTime)
      })

      this.closeEventModal()

      axios.delete(`/usuarios_tarea/${eventId}`)
      .then(() =>  this.cargarEventos())
      .catch(err => console.error(err))
    },
    

    handleEventDrop(info) {
      const movedEvent = info.event
      const tareaTitle = movedEvent.title
      const calendarApi = this.$refs.calendar.getApi()
      const currentView = calendarApi.view.type

      const oldStart = new Date(info.oldEvent?.start || info.oldStart || movedEvent._instance.range.start)
      const newStart = new Date(movedEvent.start)

      const localISOString = `${newStart.getFullYear()}-${String(newStart.getMonth() + 1).padStart(2, '0')}-${String(newStart.getDate()).padStart(2, '0')}T${String(newStart.getHours()).padStart(2, '0')}:${String(newStart.getMinutes()).padStart(2, '0')}:00`

      if (currentView === "timeGridWeek" && this.actualizarTodasPorNombre) {
        const sameTitleEvents = this.events.filter(e => {
          const eStart = new Date(e.start)
          return (
            e.title === tareaTitle &&
            eStart.getHours() === oldStart.getHours() &&
            eStart.getMinutes() === oldStart.getMinutes()
          )
        })

        const timeDiff = newStart.getTime() - oldStart.getTime()

        sameTitleEvents.forEach(e => {
          const updatedStart = new Date(new Date(e.start).getTime() + timeDiff)
          e.start = updatedStart

          const updatedISOString = `${updatedStart.getFullYear()}-${String(updatedStart.getMonth() + 1).padStart(2, '0')}-${String(updatedStart.getDate()).padStart(2, '0')}T${String(updatedStart.getHours()).padStart(2, '0')}:${String(updatedStart.getMinutes()).padStart(2, '0')}:00`

          axios.put(`/usuarios_tarea/${e.id}`, {
            fecha_hora: updatedISOString,
            asignador_id: this.loggedUserId
          }).catch(err => console.error(err))
        })

        this.cargarEventos()
      } else {
        movedEvent.setStart(newStart)

        axios.put(`/usuarios_tarea/${movedEvent.id}`, {
          fecha_hora: localISOString,
          asignador_id: this.loggedUserId
        })
        .then(() => this.cargarEventos())
        .catch(err => console.error(err))
      }

      this.$emit('tarea-movida', movedEvent)
    }
  }
}
</script>

<style scoped>
.fc {
  max-width: 100%;
}
.external-task {
  user-select: none;
  transition: background 0.2s ease;
}
.external-task:active {
  background-color: #cbd5e1;
}
</style>
