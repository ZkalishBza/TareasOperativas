(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[11],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=script&lang=js":
/*!********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=script&lang=js ***!
  \********************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _fullcalendar_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @fullcalendar/vue */ "./node_modules/@fullcalendar/vue/main.esm.js");
/* harmony import */ var _fullcalendar_daygrid__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @fullcalendar/daygrid */ "./node_modules/@fullcalendar/daygrid/main.esm.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _fullcalendar_timegrid__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @fullcalendar/timegrid */ "./node_modules/@fullcalendar/timegrid/main.esm.js");
/* harmony import */ var _fullcalendar_interaction__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @fullcalendar/interaction */ "./node_modules/@fullcalendar/interaction/main.esm.js");
/* harmony import */ var _fullcalendar_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @fullcalendar/core */ "./node_modules/@fullcalendar/core/main.esm.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    FullCalendar: _fullcalendar_vue__WEBPACK_IMPORTED_MODULE_0__["default"]
  },
  props: {
    user: Object,
    tareas: {
      type: Array,
      "default": function _default() {
        return [];
      }
    },
    loggedUserId: {
      type: Number,
      required: true
    }
  },
  data: function data() {
    return {
      events: [],
      mostrarCheckbox: false,
      actualizarTodasPorNombre: false,
      calendarPlugins: [_fullcalendar_daygrid__WEBPACK_IMPORTED_MODULE_1__["default"], _fullcalendar_timegrid__WEBPACK_IMPORTED_MODULE_3__["default"], _fullcalendar_interaction__WEBPACK_IMPORTED_MODULE_4__["default"]],
      calendarHeader: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      },
      selectedDays: [],
      daysOfWeek: [{
        label: 'Lun',
        value: 1
      }, {
        label: 'Mar',
        value: 2
      }, {
        label: 'Mié',
        value: 3
      }, {
        label: 'Jue',
        value: 4
      }, {
        label: 'Vie',
        value: 5
      }, {
        label: 'Sáb',
        value: 6
      }, {
        label: 'Dom',
        value: 0
      }],
      eventModalVisible: false,
      selectedEvent: null,
      selectedEventTitle: ''
    };
  },
  mounted: function mounted() {
    new _fullcalendar_interaction__WEBPACK_IMPORTED_MODULE_4__["Draggable"](this.$refs.tareasContainer, {
      itemSelector: '.external-task',
      eventData: function eventData(eventEl) {
        return JSON.parse(eventEl.dataset.event);
      }
    });
    this.cargarEventos();
  },
  methods: {
    cargarEventos: function cargarEventos() {
      var _this = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var response, eventos, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              _context.p = 0;
              _context.n = 1;
              return axios__WEBPACK_IMPORTED_MODULE_2___default.a.get("/usuarios_tareaActual/".concat(_this.user.id));
            case 1:
              response = _context.v;
              eventos = response.data;
              if (Array.isArray(eventos)) {
                _context.n = 2;
                break;
              }
              console.error('El backend no devolvió un array:', eventos);
              return _context.a(2);
            case 2:
              _this.events = eventos.map(function (evento) {
                return {
                  id: evento.id,
                  title: evento.tarea_nombre,
                  start: evento.fecha_hora,
                  extendedProps: {
                    tarea_id: evento.tarea_id,
                    usuario_id: evento.usuario_id,
                    asignador_id: evento.asignador_id,
                    usuario_tarea_id: evento.id
                  }
                };
              });
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              console.error('Error cargando eventos:', _t);
            case 4:
              return _context.a(2);
          }
        }, _callee, null, [[0, 3]]);
      }))();
    },
    handleExternalEvent: function handleExternalEvent(info) {
      var _this2 = this;
      var tareaId = info.event.extendedProps.tarea_id || info.event.id;
      var tareaObj = this.tareas.find(function (t) {
        return t.id === tareaId;
      });
      var titulo = tareaObj ? tareaObj.titulo : info.event.title;
      var baseEvent = {
        title: titulo,
        start: info.event.start,
        allDay: false,
        duration: info.event.duration || '01:00',
        tarea_id: tareaId
      };
      var guardarEvento = function guardarEvento(fecha) {
        axios__WEBPACK_IMPORTED_MODULE_2___default.a.post('/usuarios_tarea', {
          tarea_id: tareaId,
          usuario_id: _this2.user.id,
          asignador_id: _this2.loggedUserId,
          fecha_hora: fecha
        }).then(function (res) {
          var newId = res.data.id || Date.now();
          _this2.events.push({
            id: newId,
            title: titulo,
            start: fecha,
            allDay: false,
            extendedProps: {
              tarea_id: tareaId,
              usuario_tarea_id: newId
            }
          });
        })["catch"](function (err) {
          return console.error(err);
        });
      };
      if (this.selectedDays.length > 0) {
        var startDate = new Date(info.event.start);
        this.selectedDays.forEach(function (day) {
          var clone = new Date(startDate);
          var diff = day - startDate.getDay();
          clone.setDate(startDate.getDate() + (diff >= 0 ? diff : diff + 7));
          guardarEvento(clone);
        });
      } else {
        guardarEvento(baseEvent.start);
      }
      this.cargarEventos();
      this.$emit('tarea-asignada', {
        user: this.user,
        tarea: {
          title: titulo
        },
        fecha: info.event.start
      });
    },
    openEventOptions: function openEventOptions(info) {
      this.selectedEvent = info.event;
      this.selectedEventTitle = info.event.title;
      this.eventModalVisible = true;
    },
    closeEventModal: function closeEventModal() {
      this.eventModalVisible = false;
      this.selectedEvent = null;
      this.selectedEventTitle = '';
    },
    updateEventTitle: function updateEventTitle() {
      if (!this.selectedEvent) return;
      var oldTitle = this.selectedEvent.title;
      var newTitle = this.selectedEventTitle.trim();
      if (newTitle === '') return;
      this.events.forEach(function (e) {
        if (e.title === oldTitle) e.title = newTitle;
      });
      this.closeEventModal();
    },
    deleteEvent: function deleteEvent() {
      var _this3 = this;
      if (!this.selectedEvent) return;
      var tareaId = this.selectedEvent.extendedProps.tarea_id;
      var usuarioId = this.user.id;
      var eventId = this.selectedEvent.id;
      var title = this.selectedEvent.title;
      var startTime = new Date(this.selectedEvent.start).getTime();
      this.events = this.events.filter(function (e) {
        return !(e.title === title && new Date(e.start).getTime() === startTime);
      });
      this.closeEventModal();
      axios__WEBPACK_IMPORTED_MODULE_2___default.a["delete"]("/usuarios_tarea/".concat(eventId)).then(function () {
        return _this3.cargarEventos();
      })["catch"](function (err) {
        return console.error(err);
      });
    },
    handleEventDrop: function handleEventDrop(info) {
      var _info$oldEvent,
        _this4 = this;
      var movedEvent = info.event;
      var tareaTitle = movedEvent.title;
      var calendarApi = this.$refs.calendar.getApi();
      var currentView = calendarApi.view.type;
      var oldStart = new Date(((_info$oldEvent = info.oldEvent) === null || _info$oldEvent === void 0 ? void 0 : _info$oldEvent.start) || info.oldStart || movedEvent._instance.range.start);
      var newStart = new Date(movedEvent.start);
      var localISOString = "".concat(newStart.getFullYear(), "-").concat(String(newStart.getMonth() + 1).padStart(2, '0'), "-").concat(String(newStart.getDate()).padStart(2, '0'), "T").concat(String(newStart.getHours()).padStart(2, '0'), ":").concat(String(newStart.getMinutes()).padStart(2, '0'), ":00");
      if (currentView === "timeGridWeek" && this.actualizarTodasPorNombre) {
        var sameTitleEvents = this.events.filter(function (e) {
          var eStart = new Date(e.start);
          return e.title === tareaTitle && eStart.getHours() === oldStart.getHours() && eStart.getMinutes() === oldStart.getMinutes();
        });
        var timeDiff = newStart.getTime() - oldStart.getTime();
        sameTitleEvents.forEach(function (e) {
          var updatedStart = new Date(new Date(e.start).getTime() + timeDiff);
          e.start = updatedStart;
          var updatedISOString = "".concat(updatedStart.getFullYear(), "-").concat(String(updatedStart.getMonth() + 1).padStart(2, '0'), "-").concat(String(updatedStart.getDate()).padStart(2, '0'), "T").concat(String(updatedStart.getHours()).padStart(2, '0'), ":").concat(String(updatedStart.getMinutes()).padStart(2, '0'), ":00");
          axios__WEBPACK_IMPORTED_MODULE_2___default.a.put("/usuarios_tarea/".concat(e.id), {
            fecha_hora: updatedISOString,
            asignador_id: _this4.loggedUserId
          })["catch"](function (err) {
            return console.error(err);
          });
        });
        this.cargarEventos();
      } else {
        movedEvent.setStart(newStart);
        axios__WEBPACK_IMPORTED_MODULE_2___default.a.put("/usuarios_tarea/".concat(movedEvent.id), {
          fecha_hora: localISOString,
          asignador_id: this.loggedUserId
        }).then(function () {
          return _this4.cargarEventos();
        })["catch"](function (err) {
          return console.error(err);
        });
      }
      this.$emit('tarea-movida', movedEvent);
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/Layouts/AppLayout */ "./resources/js/Layouts/AppLayout.vue");
/* harmony import */ var _Components_UsuariosTarea_Calendar_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/Components/UsuariosTarea/Calendar.vue */ "./resources/js/Components/UsuariosTarea/Calendar.vue");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }



/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    users: Array,
    roles: Array,
    // <-- pasamos los roles desde el backend
    tareasUnidad: Array,
    userId: Number
  },
  components: {
    AppLayout: _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__["default"],
    'calendar-form': _Components_UsuariosTarea_Calendar_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  data: function data() {
    return {
      modalAbierto: false,
      usuarioActual: null
    };
  },
  methods: {
    abrirModal: function abrirModal() {
      var user = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      this.usuarioActual = user ? _objectSpread({}, user) : {
        name: '',
        email: '',
        unidad_id: '',
        password: ''
      };
      this.modalAbierto = true;
    },
    cerrarModal: function cerrarModal() {
      this.modalAbierto = false;
    },
    eliminar: function eliminar(id) {
      if (confirm('¿Estás seguro de eliminar este usuario?')) {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__["Inertia"]["delete"](route('user.destroy', id));
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=template&id=76df749c&scoped=true":
/*!******************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=template&id=76df749c&scoped=true ***!
  \******************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$selectedEvent;
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "flex h-full"
  }, [_c("div", {
    ref: "tareasContainer",
    staticClass: "w-1/3 p-4 border-r bg-white rounded-lg shadow-lg overflow-auto",
    staticStyle: {
      "max-height": "80vh"
    }
  }, [_c("h3", {
    staticClass: "text-lg font-semibold mb-4"
  }, [_vm._v("Tareas disponibles")]), _vm._v(" "), _c("ul", _vm._l(_vm.tareas, function (tarea) {
    return _c("li", {
      key: tarea.id,
      staticClass: "external-task",
      attrs: {
        "data-id": tarea.id,
        "data-event": JSON.stringify({
          title: tarea.titulo,
          duration: "01:00",
          tarea_id: tarea.id
        })
      }
    }, [_vm._v("\n        " + _vm._s(tarea.titulo) + "\n      ")]);
  }), 0), _vm._v(" "), _c("div", {
    staticClass: "mt-6 border-t pt-4"
  }, [_c("h4", {
    staticClass: "font-semibold mb-2"
  }, [_vm._v("Repetir tarea")]), _vm._v(" "), _c("div", {
    staticClass: "flex flex-wrap gap-2"
  }, _vm._l(_vm.daysOfWeek, function (day, i) {
    return _c("label", {
      key: i,
      staticClass: "flex items-center space-x-1"
    }, [_c("input", {
      directives: [{
        name: "model",
        rawName: "v-model",
        value: _vm.selectedDays,
        expression: "selectedDays"
      }],
      attrs: {
        type: "checkbox"
      },
      domProps: {
        value: day.value,
        checked: Array.isArray(_vm.selectedDays) ? _vm._i(_vm.selectedDays, day.value) > -1 : _vm.selectedDays
      },
      on: {
        change: function change($event) {
          var $$a = _vm.selectedDays,
            $$el = $event.target,
            $$c = $$el.checked ? true : false;
          if (Array.isArray($$a)) {
            var $$v = day.value,
              $$i = _vm._i($$a, $$v);
            if ($$el.checked) {
              $$i < 0 && (_vm.selectedDays = $$a.concat([$$v]));
            } else {
              $$i > -1 && (_vm.selectedDays = $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
            }
          } else {
            _vm.selectedDays = $$c;
          }
        }
      }
    }), _vm._v(" "), _c("span", [_vm._v(_vm._s(day.label))])]);
  }), 0)]), _vm._v(" "), _c("div", {
    staticClass: "mt-4 border-t pt-4"
  }, [_c("label", {
    staticClass: "flex items-center space-x-2"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.actualizarTodasPorNombre,
      expression: "actualizarTodasPorNombre"
    }],
    attrs: {
      type: "checkbox"
    },
    domProps: {
      checked: Array.isArray(_vm.actualizarTodasPorNombre) ? _vm._i(_vm.actualizarTodasPorNombre, null) > -1 : _vm.actualizarTodasPorNombre
    },
    on: {
      change: function change($event) {
        var $$a = _vm.actualizarTodasPorNombre,
          $$el = $event.target,
          $$c = $$el.checked ? true : false;
        if (Array.isArray($$a)) {
          var $$v = null,
            $$i = _vm._i($$a, $$v);
          if ($$el.checked) {
            $$i < 0 && (_vm.actualizarTodasPorNombre = $$a.concat([$$v]));
          } else {
            $$i > -1 && (_vm.actualizarTodasPorNombre = $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
          }
        } else {
          _vm.actualizarTodasPorNombre = $$c;
        }
      }
    }
  }), _vm._v(" "), _c("span", {
    staticClass: "text-gray-700"
  }, [_vm._v("Actualizar todas las tareas con el mismo nombre")])]), _vm._v(" "), _c("small", {
    staticClass: "text-gray-500 block mt-1"
  }, [_vm._v("*Aplica cuando arrastras la tarea(vista en week)")])])]), _vm._v(" "), _c("div", {
    staticClass: "w-2/3 p-4 relative"
  }, [_c("full-calendar", {
    ref: "calendar",
    attrs: {
      plugins: _vm.calendarPlugins,
      events: _vm.events,
      header: _vm.calendarHeader,
      editable: true,
      droppable: true,
      eventDurationEditable: true
    },
    on: {
      eventReceive: _vm.handleExternalEvent,
      eventClick: _vm.openEventOptions,
      eventDrop: _vm.handleEventDrop
    }
  }), _vm._v(" "), _vm.eventModalVisible ? _c("div", {
    staticClass: "absolute inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50"
  }, [_c("div", {
    staticClass: "bg-white p-6 rounded shadow-lg w-96 relative"
  }, [_c("h3", {
    staticClass: "text-lg font-semibold mb-4"
  }, [_vm._v("Opciones de tarea")]), _vm._v(" "), _c("p", {
    staticClass: "mb-4"
  }, [_c("strong", [_vm._v(_vm._s((_vm$selectedEvent = _vm.selectedEvent) === null || _vm$selectedEvent === void 0 ? void 0 : _vm$selectedEvent.title))])]), _vm._v(" "), _c("label", {
    staticClass: "block mb-2"
  }, [_vm._v("Cambiar título:")]), _vm._v(" "), _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.selectedEventTitle,
      expression: "selectedEventTitle"
    }],
    staticClass: "w-full border p-2 rounded mb-4",
    attrs: {
      type: "text"
    },
    domProps: {
      value: _vm.selectedEventTitle
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.selectedEventTitle = $event.target.value;
      }
    }
  }), _vm._v(" "), _c("div", {
    staticClass: "flex justify-end space-x-2"
  }, [_c("button", {
    staticClass: "bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600",
    on: {
      click: _vm.updateEventTitle
    }
  }, [_vm._v("\n            Guardar\n          ")]), _vm._v(" "), _c("button", {
    staticClass: "bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",
    on: {
      click: _vm.deleteEvent
    }
  }, [_vm._v("\n            Eliminar\n          ")]), _vm._v(" "), _c("button", {
    staticClass: "bg-gray-300 px-4 py-2 rounded hover:bg-gray-400",
    on: {
      click: _vm.closeEventModal
    }
  }, [_vm._v("\n            Cancelar\n          ")])])])]) : _vm._e()], 1)]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=template&id=7ae41246&scoped=true":
/*!**********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=template&id=7ae41246&scoped=true ***!
  \**********************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$usuarioActual;
  var _vm = this,
    _c = _vm._self._c;
  return _c("app-layout", {
    scopedSlots: _vm._u([{
      key: "header",
      fn: function fn() {
        return [_c("h2", {
          staticClass: "font-semibold text-xl text-gray-800 leading-tight text-center md:text-left"
        }, [_vm._v("\n       📋 Asignar tareas\n      ")])];
      },
      proxy: true
    }])
  }, [_vm._v(" "), _c("br"), _vm._v(" "), _c("div", {
    staticClass: "max-w-6xl mx-auto p-4 bg-white shadow rounded-xl"
  }, [_c("h1", {
    staticClass: "text-2xl font-semibold mb-4 text-gray-800"
  }, [_vm._v("📋 Usuarios del Sistema")]), _vm._v(" "), _c("div", {
    staticClass: "overflow-x-auto"
  }, [_c("table", {
    staticClass: "min-w-full text-left border border-gray-200 rounded-xl"
  }, [_c("thead", {
    staticClass: "bg-gray-100"
  }, [_c("tr", [_c("th", {
    staticClass: "border px-4 py-2 font-semibold"
  }, [_vm._v("Nombre")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 font-semibold"
  }, [_vm._v("Email")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 font-semibold"
  }, [_vm._v("Unidad")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 font-semibold text-center"
  }, [_vm._v("Acciones")])])]), _vm._v(" "), _c("tbody", [_vm._l(_vm.users, function (user) {
    return _c("tr", {
      key: user.id,
      staticClass: "hover:bg-gray-50 transition duration-150"
    }, [_c("td", {
      staticClass: "border px-4 py-2"
    }, [_vm._v(_vm._s(user.name))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2"
    }, [_vm._v(_vm._s(user.email))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2"
    }, [_vm._v(_vm._s(user.unidad))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2 text-center"
    }, [_c("div", {
      staticClass: "flex justify-center"
    }, [_c("button", {
      staticClass: "bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm shadow transition",
      on: {
        click: function click($event) {
          return _vm.abrirModal(user);
        }
      }
    }, [_vm._v("\n                📝 Asignar tareas\n              ")])])])]);
  }), _vm._v(" "), _vm.users.length === 0 ? _c("tr", [_c("td", {
    staticClass: "text-center py-4 text-gray-500 italic",
    attrs: {
      colspan: "4"
    }
  }, [_vm._v("\n            No hay usuarios registrados\n          ")])]) : _vm._e()], 2)])])]), _vm._v(" "), _vm.modalAbierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4"
  }, [_c("div", {
    staticClass: "bg-white rounded-xl shadow-xl w-full max-w-5xl max-h-[90vh] overflow-auto p-6 relative animate-fadeIn"
  }, [_c("button", {
    staticClass: "absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold",
    on: {
      click: _vm.cerrarModal
    }
  }, [_vm._v("\n          ✕\n        ")]), _vm._v(" "), _c("h3", {
    staticClass: "text-xl font-semibold mb-4 text-gray-800 text-center"
  }, [_vm._v("\n          Asignar tareas a: \n          "), _c("span", {
    staticClass: "text-blue-600"
  }, [_vm._v(_vm._s((_vm$usuarioActual = _vm.usuarioActual) === null || _vm$usuarioActual === void 0 ? void 0 : _vm$usuarioActual.name))])]), _vm._v(" "), _c("calendar-form", {
    attrs: {
      user: _vm.usuarioActual,
      loggedUserId: _vm.userId,
      tareas: _vm.tareasUnidad,
      "submit-text": "Guardar"
    },
    on: {
      cancel: _vm.cerrarModal,
      submitted: _vm.cerrarModal
    }
  })], 1)]) : _vm._e()]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, ".fc[data-v-76df749c] {\n  max-width: 100%;\n}\n.external-task[data-v-76df749c] {\n  -webkit-user-select: none;\n     -moz-user-select: none;\n          user-select: none;\n  transition: background 0.2s ease;\n}\n.external-task[data-v-76df749c]:active {\n  background-color: #cbd5e1;\n}\r\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, "@keyframes fadeIn-7ae41246 {\nfrom { opacity: 0; transform: scale(0.95);\n}\nto { opacity: 1; transform: scale(1);\n}\n}\n.animate-fadeIn[data-v-7ae41246] { animation: fadeIn-7ae41246 .2s ease-out;\n}\r\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css");

if(typeof content === 'string') content = [[module.i, content, '']];

var transform;
var insertInto;



var options = {"hmr":true}

options.transform = transform
options.insertInto = undefined;

var update = __webpack_require__(/*! ../../../../node_modules/style-loader/lib/addStyles.js */ "./node_modules/style-loader/lib/addStyles.js")(content, options);

if(content.locals) module.exports = content.locals;

if(false) {}

/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css");

if(typeof content === 'string') content = [[module.i, content, '']];

var transform;
var insertInto;



var options = {"hmr":true}

options.transform = transform
options.insertInto = undefined;

var update = __webpack_require__(/*! ../../../../node_modules/style-loader/lib/addStyles.js */ "./node_modules/style-loader/lib/addStyles.js")(content, options);

if(content.locals) module.exports = content.locals;

if(false) {}

/***/ }),

/***/ "./resources/js/Components/UsuariosTarea/Calendar.vue":
/*!************************************************************!*\
  !*** ./resources/js/Components/UsuariosTarea/Calendar.vue ***!
  \************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Calendar_vue_vue_type_template_id_76df749c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Calendar.vue?vue&type=template&id=76df749c&scoped=true */ "./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=template&id=76df749c&scoped=true");
/* harmony import */ var _Calendar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Calendar.vue?vue&type=script&lang=js */ "./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _Calendar_vue_vue_type_style_index_0_id_76df749c_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css */ "./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _Calendar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Calendar_vue_vue_type_template_id_76df749c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Calendar_vue_vue_type_template_id_76df749c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "76df749c",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Components/UsuariosTarea/Calendar.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=script&lang=js":
/*!************************************************************************************!*\
  !*** ./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=script&lang=js ***!
  \************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Calendar.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css":
/*!********************************************************************************************************************!*\
  !*** ./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css ***!
  \********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_style_index_0_id_76df749c_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader!../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=style&index=0&id=76df749c&scoped=true&lang=css");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_style_index_0_id_76df749c_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_style_index_0_id_76df749c_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_style_index_0_id_76df749c_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_style_index_0_id_76df749c_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=template&id=76df749c&scoped=true":
/*!******************************************************************************************************!*\
  !*** ./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=template&id=76df749c&scoped=true ***!
  \******************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_template_id_76df749c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Calendar.vue?vue&type=template&id=76df749c&scoped=true */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/UsuariosTarea/Calendar.vue?vue&type=template&id=76df749c&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_template_id_76df749c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Calendar_vue_vue_type_template_id_76df749c_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/Pages/UsuariosTarea/Index.vue":
/*!****************************************************!*\
  !*** ./resources/js/Pages/UsuariosTarea/Index.vue ***!
  \****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_7ae41246_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=7ae41246&scoped=true */ "./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=template&id=7ae41246&scoped=true");
/* harmony import */ var _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js */ "./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _Index_vue_vue_type_style_index_0_id_7ae41246_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css */ "./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_7ae41246_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_7ae41246_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "7ae41246",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Pages/UsuariosTarea/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=script&lang=js":
/*!****************************************************************************!*\
  !*** ./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=script&lang=js ***!
  \****************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css":
/*!************************************************************************************************************!*\
  !*** ./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css ***!
  \************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_7ae41246_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader!../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=style&index=0&id=7ae41246&scoped=true&lang=css");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_7ae41246_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_7ae41246_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_7ae41246_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_7ae41246_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=template&id=7ae41246&scoped=true":
/*!**********************************************************************************************!*\
  !*** ./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=template&id=7ae41246&scoped=true ***!
  \**********************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_7ae41246_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=7ae41246&scoped=true */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuariosTarea/Index.vue?vue&type=template&id=7ae41246&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_7ae41246_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_7ae41246_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);