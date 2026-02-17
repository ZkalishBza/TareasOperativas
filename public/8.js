(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[8],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Tareas/Listado.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    tareas: Array,
    abierto: Boolean,
    unidad: Object
  },
  data: function data() {
    return {
      tareasSeleccionadas: []
    };
  },
  methods: {
    guardarSeleccion: function guardarSeleccion() {
      this.$emit('seleccionadas', this.tareasSeleccionadas);
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/TareaForm.vue?vue&type=script&lang=js":
/*!**************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Tareas/TareaForm.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    tarea: {
      type: Object,
      "default": function _default() {
        return {
          titulo: '',
          descripcion: ''
        };
      }
    },
    unidadId: Number,
    submitText: {
      type: String,
      "default": 'Guardar'
    }
  },
  data: function data() {
    var _this$tarea, _this$tarea2, _this$tarea3;
    return {
      form: {
        titulo: ((_this$tarea = this.tarea) === null || _this$tarea === void 0 ? void 0 : _this$tarea.titulo) || '',
        descripcion: ((_this$tarea2 = this.tarea) === null || _this$tarea2 === void 0 ? void 0 : _this$tarea2.descripcion) || '',
        manual: null,
        manualPreview: (_this$tarea3 = this.tarea) !== null && _this$tarea3 !== void 0 && _this$tarea3.manual ? "/storage/".concat(this.tarea.manual) : null
      },
      errors: {}
    };
  },
  methods: {
    handleFile: function handleFile(event) {
      this.form.manual = event.target.files[0];
      this.form.manualPreview = this.form.manual;
    },
    submit: function submit() {
      var _this$tarea4,
        _this = this;
      this.errors = {};
      if (!this.form.titulo) this.errors.titulo = 'El título es obligatorio.';
      if (Object.keys(this.errors).length > 0) return;
      var data = new FormData();
      data.append('titulo', this.form.titulo);
      data.append('descripcion', this.form.descripcion);
      if (this.form.manual) data.append('manual', this.form.manual);
      if ((_this$tarea4 = this.tarea) !== null && _this$tarea4 !== void 0 && _this$tarea4.id) {
        data.append('_method', 'PUT');
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__["Inertia"].post(route('unidades.tareas.update', [this.tarea.unidad_id, this.tarea.id]), data, {
          forceFormData: true,
          onSuccess: function onSuccess() {
            return _this.$emit('submitted');
          }
        });
      } else {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__["Inertia"].post(route('unidades.tareas.store', this.unidadId), data, {
          forceFormData: true,
          onSuccess: function onSuccess() {
            return _this.$emit('submitted');
          }
        });
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Tareas/Index.vue?vue&type=script&lang=js":
/*!*****************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/Tareas/Index.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/Layouts/AppLayout */ "./resources/js/Layouts/AppLayout.vue");
/* harmony import */ var _Components_Tareas_TareaForm_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/Components/Tareas/TareaForm.vue */ "./resources/js/Components/Tareas/TareaForm.vue");
/* harmony import */ var _Components_Tareas_Listado_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/Components/Tareas/Listado.vue */ "./resources/js/Components/Tareas/Listado.vue");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }




/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    unidad: Object,
    tareas: Array,
    todasLasTareas: Array
  },
  components: {
    AppLayout: _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__["default"],
    TareaForm: _Components_Tareas_TareaForm_vue__WEBPACK_IMPORTED_MODULE_1__["default"],
    Listado: _Components_Tareas_Listado_vue__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  data: function data() {
    return {
      modalAbierto: false,
      tareaActual: null,
      modalListadoAbierto: false
    };
  },
  methods: {
    verDetalle: function verDetalle(unidadid, tareaId) {
      this.$inertia.get(route('unidades.tareas.detalles.index', [unidadid, tareaId]));
    },
    abrirListadoModal: function abrirListadoModal() {
      this.modalListadoAbierto = true;
    },
    cerrarListadoModal: function cerrarListadoModal() {
      this.modalListadoAbierto = false;
    },
    guardarSeleccion: function guardarSeleccion(tareasSeleccionadas) {
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__["Inertia"].post(route('tareas.agregar-multiples', this.unidad.id), {
        tareas: tareasSeleccionadas
      });
      this.cerrarListadoModal();
    },
    abrirModal: function abrirModal() {
      var tarea = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      this.tareaActual = tarea ? _objectSpread({}, tarea) : {
        titulo: '',
        descripcion: '',
        activa: true,
        manual: null
      };
      this.modalAbierto = true;
    },
    cerrarModal: function cerrarModal() {
      this.modalAbierto = false;
      this.tareaActual = null;
    },
    desactivar: function desactivar(id) {
      if (confirm('¿Estás seguro de desactivar esta tarea?')) {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__["Inertia"]["delete"](route('unidades.tareas.destroy', [this.unidad.id, id]));
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=template&id=7813c23c":
/*!**********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Tareas/Listado.vue?vue&type=template&id=7813c23c ***!
  \**********************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("transition", {
    attrs: {
      name: "fade"
    }
  }, [_vm.abierto ? _c("div", {
    staticClass: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
  }, [_c("div", {
    staticClass: "bg-white w-full max-w-md rounded-2xl shadow-xl p-6 transform transition-all animation-slide-up border border-gray-100"
  }, [_c("div", {
    staticClass: "flex items-center justify-between mb-4"
  }, [_c("h3", {
    staticClass: "text-xl font-semibold text-gray-800 flex items-center gap-2"
  }, [_vm._v("\n          ✅ Seleccionar tareas\n        ")]), _vm._v(" "), _c("button", {
    staticClass: "text-gray-500 hover:text-gray-800 text-lg",
    on: {
      click: function click($event) {
        return _vm.$emit("cancel");
      }
    }
  }, [_vm._v("\n          ✕\n        ")])]), _vm._v(" "), _c("div", {
    staticClass: "max-h-64 overflow-y-auto space-y-2 pr-1 custom-scroll"
  }, _vm._l(_vm.tareas, function (tarea) {
    return _c("label", {
      key: tarea.id,
      staticClass: "flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition"
    }, [_c("input", {
      directives: [{
        name: "model",
        rawName: "v-model",
        value: _vm.tareasSeleccionadas,
        expression: "tareasSeleccionadas"
      }],
      staticClass: "h-4 w-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500",
      attrs: {
        type: "checkbox"
      },
      domProps: {
        value: tarea.id,
        checked: Array.isArray(_vm.tareasSeleccionadas) ? _vm._i(_vm.tareasSeleccionadas, tarea.id) > -1 : _vm.tareasSeleccionadas
      },
      on: {
        change: function change($event) {
          var $$a = _vm.tareasSeleccionadas,
            $$el = $event.target,
            $$c = $$el.checked ? true : false;
          if (Array.isArray($$a)) {
            var $$v = tarea.id,
              $$i = _vm._i($$a, $$v);
            if ($$el.checked) {
              $$i < 0 && (_vm.tareasSeleccionadas = $$a.concat([$$v]));
            } else {
              $$i > -1 && (_vm.tareasSeleccionadas = $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
            }
          } else {
            _vm.tareasSeleccionadas = $$c;
          }
        }
      }
    }), _vm._v(" "), _c("span", {
      staticClass: "text-gray-700"
    }, [_vm._v(_vm._s(tarea.titulo))])]);
  }), 0), _vm._v(" "), _c("div", {
    staticClass: "flex justify-end mt-5 gap-2"
  }, [_c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 transition font-medium",
    on: {
      click: function click($event) {
        return _vm.$emit("cancel");
      }
    }
  }, [_vm._v("\n          Cancelar\n        ")]), _vm._v(" "), _c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition font-medium shadow-sm",
    on: {
      click: _vm.guardarSeleccion
    }
  }, [_vm._v("\n          Agregar\n        ")])])])]) : _vm._e()]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/TareaForm.vue?vue&type=template&id=5a8c5553":
/*!************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Tareas/TareaForm.vue?vue&type=template&id=5a8c5553 ***!
  \************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("form", {
    staticClass: "space-y-5",
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.submit.apply(null, arguments);
      }
    }
  }, [_c("div", [_c("label", {
    staticClass: "block font-medium text-gray-700 mb-1"
  }, [_vm._v("Título")]), _vm._v(" "), _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.form.titulo,
      expression: "form.titulo"
    }],
    staticClass: "w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500",
    attrs: {
      type: "text",
      placeholder: "Escribe el título de la tarea"
    },
    domProps: {
      value: _vm.form.titulo
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.form, "titulo", $event.target.value);
      }
    }
  }), _vm._v(" "), _vm.errors.titulo ? _c("p", {
    staticClass: "text-red-500 text-sm mt-1"
  }, [_vm._v(_vm._s(_vm.errors.titulo))]) : _vm._e()]), _vm._v(" "), _c("div", [_c("label", {
    staticClass: "block font-medium text-gray-700 mb-1"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("textarea", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.form.descripcion,
      expression: "form.descripcion"
    }],
    staticClass: "w-full rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500",
    attrs: {
      rows: "4",
      placeholder: "Describe la tarea"
    },
    domProps: {
      value: _vm.form.descripcion
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.form, "descripcion", $event.target.value);
      }
    }
  }), _vm._v(" "), _vm.errors.descripcion ? _c("p", {
    staticClass: "text-red-500 text-sm mt-1"
  }, [_vm._v(_vm._s(_vm.errors.descripcion))]) : _vm._e()]), _vm._v(" "), _c("div", [_c("label", {
    staticClass: "block font-medium text-gray-700 mb-1"
  }, [_vm._v("Manual (PDF o Word)")]), _vm._v(" "), _c("label", {
    staticClass: "flex items-center gap-3 cursor-pointer p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
  }, [_vm._v("\n      📎\n      "), _c("span", {
    staticClass: "text-gray-700"
  }, [_vm._v("Seleccionar archivo")]), _vm._v(" "), _c("input", {
    staticClass: "hidden",
    attrs: {
      type: "file",
      accept: ".pdf,.doc,.docx"
    },
    on: {
      change: _vm.handleFile
    }
  })]), _vm._v(" "), _vm.form.manualPreview || _vm.form.manual ? _c("div", {
    staticClass: "mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2"
  }, [_vm._v("\n      📄  \n      "), _c("span", {
    staticClass: "text-blue-700 text-sm truncate"
  }, [_vm._v(_vm._s(_vm.form.manual || "Archivo cargado"))])]) : _vm._e()]), _vm._v(" "), _c("div", {
    staticClass: "flex justify-end space-x-2 pt-2"
  }, [_c("button", {
    staticClass: "px-4 py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-100 transition font-medium",
    attrs: {
      type: "button"
    },
    on: {
      click: function click($event) {
        return _vm.$emit("cancel");
      }
    }
  }, [_vm._v("\n      Cancelar\n    ")]), _vm._v(" "), _c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-medium shadow-sm",
    attrs: {
      type: "submit"
    }
  }, [_vm._v("\n      " + _vm._s(_vm.submitText) + "\n    ")])])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Tareas/Index.vue?vue&type=template&id=32b274c4":
/*!***************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/Tareas/Index.vue?vue&type=template&id=32b274c4 ***!
  \***************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$tareaActual, _vm$tareaActual2;
  var _vm = this,
    _c = _vm._self._c;
  return _c("app-layout", {
    scopedSlots: _vm._u([{
      key: "header",
      fn: function fn() {
        return [_c("h2", {
          staticClass: "font-semibold text-xl text-gray-800 leading-tight flex items-center gap-2"
        }, [_vm._v("\n      📋 Tareas de " + _vm._s(_vm.unidad.nombre) + "\n    ")])];
      },
      proxy: true
    }])
  }, [_vm._v(" "), _c("div", {
    staticClass: "py-4 max-w-4xl mx-auto flex gap-3"
  }, [_c("button", {
    staticClass: "bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition",
    on: {
      click: _vm.abrirModal
    }
  }, [_vm._v("\n      ➕ Nueva Tarea\n    ")]), _vm._v(" "), _c("button", {
    staticClass: "bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition",
    on: {
      click: _vm.abrirListadoModal
    }
  }, [_vm._v("\n      📦 Lista Tareas\n    ")])]), _vm._v(" "), _c("div", {
    staticClass: "max-w-4xl mx-auto p-4 bg-white shadow rounded-lg"
  }, [_c("table", {
    staticClass: "min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden"
  }, [_c("thead", {
    staticClass: "bg-gray-100 text-gray-700 text-xs uppercase"
  }, [_c("tr", [_c("th", {
    staticClass: "border px-4 py-2"
  }, [_vm._v("Título")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2"
  }, [_vm._v("Manual")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 text-center"
  }, [_vm._v("Acciones")])])]), _vm._v(" "), _c("tbody", _vm._l(_vm.tareas, function (tarea) {
    return _c("tr", {
      key: tarea.id,
      staticClass: "hover:bg-gray-50"
    }, [_c("td", {
      staticClass: "border px-4 py-2 font-medium"
    }, [_vm._v(_vm._s(tarea.titulo))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2 text-gray-600"
    }, [_vm._v(_vm._s(tarea.descripcion))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2"
    }, [tarea.manual ? _c("a", {
      staticClass: "text-blue-600 underline hover:opacity-80",
      attrs: {
        href: "/storage/".concat(tarea.manual),
        target: "_blank"
      }
    }, [_vm._v("\n              📄 Ver Manual\n            ")]) : _c("span", {
      staticClass: "text-gray-400"
    }, [_vm._v("—")])]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2 text-center space-x-2"
    }, [_c("button", {
      staticClass: "bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600",
      on: {
        click: function click($event) {
          return _vm.abrirModal(tarea);
        }
      }
    }, [_vm._v("Editar ✏️")]), _vm._v(" "), _c("button", {
      staticClass: "bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700",
      on: {
        click: function click($event) {
          return _vm.verDetalle(_vm.unidad.id, tarea.id);
        }
      }
    }, [_vm._v(" Detalles 👁️")]), _vm._v(" "), _c("button", {
      staticClass: "bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700",
      on: {
        click: function click($event) {
          return _vm.desactivar(tarea.id);
        }
      }
    }, [_vm._v("Eliminar 🗑️")])])]);
  }), 0)])]), _vm._v(" "), _vm.modalAbierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black/40 flex justify-center items-center z-50"
  }, [_c("div", {
    staticClass: "bg-white rounded-xl shadow-xl w-96 p-6"
  }, [_c("h3", {
    staticClass: "text-lg font-semibold mb-4 text-gray-700"
  }, [_vm._v("\n        " + _vm._s((_vm$tareaActual = _vm.tareaActual) !== null && _vm$tareaActual !== void 0 && _vm$tareaActual.id ? "Editar Tarea" : "Nueva Tarea") + "\n      ")]), _vm._v(" "), _c("tarea-form", {
    attrs: {
      tarea: _vm.tareaActual,
      "unidad-id": _vm.unidad.id,
      "submit-text": (_vm$tareaActual2 = _vm.tareaActual) !== null && _vm$tareaActual2 !== void 0 && _vm$tareaActual2.id ? "Actualizar" : "Guardar"
    },
    on: {
      cancel: _vm.cerrarModal,
      submitted: _vm.cerrarModal
    }
  })], 1)]) : _vm._e(), _vm._v(" "), _c("Listado", {
    attrs: {
      tareas: _vm.todasLasTareas,
      abierto: _vm.modalListadoAbierto,
      unidad: _vm.unidad
    },
    on: {
      cancel: _vm.cerrarListadoModal,
      seleccionadas: _vm.guardarSeleccion
    }
  })], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, ".fade-enter-active, .fade-leave-active {\n  transition: opacity .25s ease;\n}\n.fade-enter-from, .fade-leave-to {\n  opacity: 0;\n}\n\n/* Scroll bonito */\n.custom-scroll::-webkit-scrollbar {\n  width: 6px;\n}\n.custom-scroll::-webkit-scrollbar-thumb {\n  background: #b5b5b5;\n  border-radius: 8px;\n}\n.custom-scroll::-webkit-scrollbar-track {\n  background: #f1f1f1;\n}\r\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css");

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

/***/ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js":
/*!********************************************************************!*\
  !*** ./node_modules/vue-loader/lib/runtime/componentNormalizer.js ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return normalizeComponent; });
/* globals __VUE_SSR_CONTEXT__ */

// IMPORTANT: Do NOT use ES2015 features in this file (except for modules).
// This module is a runtime utility for cleaner component module output and will
// be included in the final webpack user bundle.

function normalizeComponent(
  scriptExports,
  render,
  staticRenderFns,
  functionalTemplate,
  injectStyles,
  scopeId,
  moduleIdentifier /* server only */,
  shadowMode /* vue-cli only */
) {
  // Vue.extend constructor export interop
  var options =
    typeof scriptExports === 'function' ? scriptExports.options : scriptExports

  // render functions
  if (render) {
    options.render = render
    options.staticRenderFns = staticRenderFns
    options._compiled = true
  }

  // functional template
  if (functionalTemplate) {
    options.functional = true
  }

  // scopedId
  if (scopeId) {
    options._scopeId = 'data-v-' + scopeId
  }

  var hook
  if (moduleIdentifier) {
    // server build
    hook = function (context) {
      // 2.3 injection
      context =
        context || // cached call
        (this.$vnode && this.$vnode.ssrContext) || // stateful
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) // functional
      // 2.2 with runInNewContext: true
      if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
        context = __VUE_SSR_CONTEXT__
      }
      // inject component styles
      if (injectStyles) {
        injectStyles.call(this, context)
      }
      // register component module identifier for async chunk inferrence
      if (context && context._registeredComponents) {
        context._registeredComponents.add(moduleIdentifier)
      }
    }
    // used by ssr in case component is cached and beforeCreate
    // never gets called
    options._ssrRegister = hook
  } else if (injectStyles) {
    hook = shadowMode
      ? function () {
          injectStyles.call(
            this,
            (options.functional ? this.parent : this).$root.$options.shadowRoot
          )
        }
      : injectStyles
  }

  if (hook) {
    if (options.functional) {
      // for template-only hot-reload because in that case the render fn doesn't
      // go through the normalizer
      options._injectStyles = hook
      // register for functional component in vue file
      var originalRender = options.render
      options.render = function renderWithStyleInjection(h, context) {
        hook.call(context)
        return originalRender(h, context)
      }
    } else {
      // inject component registration as beforeCreate hook
      var existing = options.beforeCreate
      options.beforeCreate = existing ? [].concat(existing, hook) : [hook]
    }
  }

  return {
    exports: scriptExports,
    options: options
  }
}


/***/ }),

/***/ "./resources/js/Components/Tareas/Listado.vue":
/*!****************************************************!*\
  !*** ./resources/js/Components/Tareas/Listado.vue ***!
  \****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Listado_vue_vue_type_template_id_7813c23c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Listado.vue?vue&type=template&id=7813c23c */ "./resources/js/Components/Tareas/Listado.vue?vue&type=template&id=7813c23c");
/* harmony import */ var _Listado_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Listado.vue?vue&type=script&lang=js */ "./resources/js/Components/Tareas/Listado.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _Listado_vue_vue_type_style_index_0_id_7813c23c_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css */ "./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _Listado_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Listado_vue_vue_type_template_id_7813c23c__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Listado_vue_vue_type_template_id_7813c23c__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Components/Tareas/Listado.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Components/Tareas/Listado.vue?vue&type=script&lang=js":
/*!****************************************************************************!*\
  !*** ./resources/js/Components/Tareas/Listado.vue?vue&type=script&lang=js ***!
  \****************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Listado.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css":
/*!************************************************************************************************!*\
  !*** ./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_style_index_0_id_7813c23c_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader!../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=style&index=0&id=7813c23c&lang=css");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_style_index_0_id_7813c23c_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_style_index_0_id_7813c23c_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_style_index_0_id_7813c23c_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_style_index_0_id_7813c23c_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./resources/js/Components/Tareas/Listado.vue?vue&type=template&id=7813c23c":
/*!**********************************************************************************!*\
  !*** ./resources/js/Components/Tareas/Listado.vue?vue&type=template&id=7813c23c ***!
  \**********************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_template_id_7813c23c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Listado.vue?vue&type=template&id=7813c23c */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/Listado.vue?vue&type=template&id=7813c23c");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_template_id_7813c23c__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Listado_vue_vue_type_template_id_7813c23c__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/Components/Tareas/TareaForm.vue":
/*!******************************************************!*\
  !*** ./resources/js/Components/Tareas/TareaForm.vue ***!
  \******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _TareaForm_vue_vue_type_template_id_5a8c5553__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TareaForm.vue?vue&type=template&id=5a8c5553 */ "./resources/js/Components/Tareas/TareaForm.vue?vue&type=template&id=5a8c5553");
/* harmony import */ var _TareaForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TareaForm.vue?vue&type=script&lang=js */ "./resources/js/Components/Tareas/TareaForm.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _TareaForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _TareaForm_vue_vue_type_template_id_5a8c5553__WEBPACK_IMPORTED_MODULE_0__["render"],
  _TareaForm_vue_vue_type_template_id_5a8c5553__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Components/Tareas/TareaForm.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Components/Tareas/TareaForm.vue?vue&type=script&lang=js":
/*!******************************************************************************!*\
  !*** ./resources/js/Components/Tareas/TareaForm.vue?vue&type=script&lang=js ***!
  \******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TareaForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./TareaForm.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/TareaForm.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_TareaForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Components/Tareas/TareaForm.vue?vue&type=template&id=5a8c5553":
/*!************************************************************************************!*\
  !*** ./resources/js/Components/Tareas/TareaForm.vue?vue&type=template&id=5a8c5553 ***!
  \************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_TareaForm_vue_vue_type_template_id_5a8c5553__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./TareaForm.vue?vue&type=template&id=5a8c5553 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Tareas/TareaForm.vue?vue&type=template&id=5a8c5553");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_TareaForm_vue_vue_type_template_id_5a8c5553__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_TareaForm_vue_vue_type_template_id_5a8c5553__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/Pages/Tareas/Index.vue":
/*!*********************************************!*\
  !*** ./resources/js/Pages/Tareas/Index.vue ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_32b274c4__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=32b274c4 */ "./resources/js/Pages/Tareas/Index.vue?vue&type=template&id=32b274c4");
/* harmony import */ var _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js */ "./resources/js/Pages/Tareas/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_32b274c4__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_32b274c4__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Pages/Tareas/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Pages/Tareas/Index.vue?vue&type=script&lang=js":
/*!*********************************************************************!*\
  !*** ./resources/js/Pages/Tareas/Index.vue?vue&type=script&lang=js ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Tareas/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Pages/Tareas/Index.vue?vue&type=template&id=32b274c4":
/*!***************************************************************************!*\
  !*** ./resources/js/Pages/Tareas/Index.vue?vue&type=template&id=32b274c4 ***!
  \***************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_32b274c4__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=32b274c4 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Tareas/Index.vue?vue&type=template&id=32b274c4");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_32b274c4__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_32b274c4__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);