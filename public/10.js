(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[10],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/DetalleForm.vue?vue&type=script&lang=js":
/*!******************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Detalles/DetalleForm.vue?vue&type=script&lang=js ***!
  \******************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    detalle: Object,
    unidadId: Number,
    tareaId: Number,
    submitText: {
      type: String,
      "default": "Guardar"
    }
  },
  data: function data() {
    var _this$detalle, _this$detalle2;
    return {
      form: {
        detalle: ((_this$detalle = this.detalle) === null || _this$detalle === void 0 ? void 0 : _this$detalle.detalle) || "",
        descripcion: ((_this$detalle2 = this.detalle) === null || _this$detalle2 === void 0 ? void 0 : _this$detalle2.descripcion) || "",
        tarea_id: this.tareaId,
        img: null,
        imgPreview: null
      }
    };
  },
  methods: {
    handleFile: function handleFile(event) {
      var file = event.target.files[0];
      if (file) {
        this.form.img = file;
        this.form.imgPreview = URL.createObjectURL(file);
      }
    },
    submit: function submit() {
      var _this$detalle3,
        _this = this;
      if (!this.tareaId || !this.unidadId) {
        console.error("Faltan parámetros para la ruta:", this.unidadId, this.tareaId);
        return;
      }

      // Construimos FormData (para enviar archivos)
      var formData = new FormData();
      formData.append("detalle", this.form.detalle);
      formData.append("descripcion", this.form.descripcion);
      formData.append("tarea_id", this.tareaId);
      if (this.form.img) {
        formData.append("img", this.form.img);
      }

      // Determinar si es creación o edición
      var routeParams = {
        unidad: this.unidadId,
        tarea: this.tareaId
      };
      if (this.detalle && this.detalle.id) {
        routeParams.detalle = this.detalle.id;
        formData.append("_method", "PUT"); // Laravel espera PUT
      }
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__["Inertia"].post(route((_this$detalle3 = this.detalle) !== null && _this$detalle3 !== void 0 && _this$detalle3.id ? "unidades.tareas.detalles.update" : "unidades.tareas.detalles.store", routeParams), formData, {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: function onSuccess() {
          return _this.$emit("submitted");
        }
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=script&lang=js":
/*!**********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=script&lang=js ***!
  \**********************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    detalles: Array,
    abierto: Boolean,
    tarea: Object,
    unidad: Object
  },
  data: function data() {
    return {
      detallesSeleccionados: []
    };
  },
  methods: {
    guardarSeleccion: function guardarSeleccion() {
      this.$emit('seleccionadas', this.detallesSeleccionados);
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Detalles/Index.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/Detalles/Index.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/Layouts/AppLayout */ "./resources/js/Layouts/AppLayout.vue");
/* harmony import */ var _Components_Detalles_ListadoDetalles_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/Components/Detalles/ListadoDetalles.vue */ "./resources/js/Components/Detalles/ListadoDetalles.vue");
/* harmony import */ var _Components_Detalles_DetalleForm_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/Components/Detalles/DetalleForm.vue */ "./resources/js/Components/Detalles/DetalleForm.vue");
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
    tarea: Object,
    detalles: {
      type: Array,
      "default": function _default() {
        return [];
      }
    }
  },
  components: {
    AppLayout: _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__["default"],
    DetalleForm: _Components_Detalles_DetalleForm_vue__WEBPACK_IMPORTED_MODULE_2__["default"],
    ListadoDetalles: _Components_Detalles_ListadoDetalles_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  data: function data() {
    return {
      modalAbierto: false,
      detalleActual: null,
      modalDetallesAbierto: false,
      todosLosDetalles: []
    };
  },
  methods: {
    abrirListadoDetalles: function abrirListadoDetalles() {
      this.modalDetallesAbierto = true;
    },
    cerrarModalDetalles: function cerrarModalDetalles() {
      this.modalDetallesAbierto = false;
    },
    guardarSeleccionDetalles: function guardarSeleccionDetalles(detallesSeleccionados) {
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__["Inertia"].post(route('detalles.agregar-multiples', [this.unidad.id, this.tarea.id]), {
        detalles: detallesSeleccionados
      });
      this.cerrarModalDetalles();
    },
    abrirModal: function abrirModal(detalle) {
      console.log(detalle);
      this.detalleActual = detalle ? _objectSpread(_objectSpread({}, detalle), {}, {
        tarea_id: detalle.tarea_id
      }) // ⚠️ incluye id y tarea_id
      : {
        detalle: '',
        descripcion: '',
        tarea_id: this.tarea.id
      };
      this.modalAbierto = true;
    },
    cerrarModal: function cerrarModal() {
      this.modalAbierto = false;
      this.detalleActual = null;
    },
    desactivarDetalle: function desactivarDetalle(id) {
      if (confirm('¿Seguro de desactivar este detalle?')) {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_3__["Inertia"]["delete"](route('unidades.tareas.detalles.destroy', [id, this.unidad.id, this.tarea.id]));
      }
    },
    editarDetalle: function editarDetalle(detalle) {
      this.abrirModal(detalle);
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/DetalleForm.vue?vue&type=template&id=351e6bd3":
/*!****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Detalles/DetalleForm.vue?vue&type=template&id=351e6bd3 ***!
  \****************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$detalle;
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "w-full max-w-xl mx-auto"
  }, [_c("form", {
    staticClass: "bg-white shadow-md rounded-xl p-6 space-y-5",
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.submit.apply(null, arguments);
      }
    }
  }, [_c("h2", {
    staticClass: "text-xl font-semibold text-gray-800 border-b pb-2"
  }, [_vm._v("\n      " + _vm._s(_vm.submitText) + " Detalle\n    ")]), _vm._v(" "), _c("div", [_c("label", {
    staticClass: "block text-gray-700 font-semibold mb-1"
  }, [_vm._v("Detalle")]), _vm._v(" "), _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.form.detalle,
      expression: "form.detalle"
    }],
    staticClass: "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    attrs: {
      type: "text",
      placeholder: "Título del detalle",
      required: ""
    },
    domProps: {
      value: _vm.form.detalle
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.form, "detalle", $event.target.value);
      }
    }
  })]), _vm._v(" "), _c("div", [_c("label", {
    staticClass: "block text-gray-700 font-semibold mb-1"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("textarea", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.form.descripcion,
      expression: "form.descripcion"
    }],
    staticClass: "w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    attrs: {
      rows: "4",
      placeholder: "Describe el detalle"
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
  })]), _vm._v(" "), _c("div", [_c("label", {
    staticClass: "block text-gray-700 font-semibold mb-1"
  }, [_vm._v("Imagen Tarea")]), _vm._v(" "), _c("div", {
    staticClass: "border border-dashed rounded-lg p-4 text-center hover:bg-gray-50 cursor-pointer",
    on: {
      click: function click($event) {
        return _vm.$refs.fileInput.click();
      }
    }
  }, [_c("span", {
    staticClass: "text-sm text-gray-500"
  }, [_vm._v("Haz clic para seleccionar imagen")]), _vm._v(" "), _c("input", {
    ref: "fileInput",
    staticClass: "hidden",
    attrs: {
      type: "file",
      accept: "image/*"
    },
    on: {
      change: _vm.handleFile
    }
  })]), _vm._v(" "), _vm.form.imgPreview ? _c("div", {
    staticClass: "mt-3 flex justify-center"
  }, [_c("img", {
    staticClass: "w-40 h-40 object-cover rounded-lg border shadow",
    attrs: {
      src: _vm.form.imgPreview
    }
  })]) : (_vm$detalle = _vm.detalle) !== null && _vm$detalle !== void 0 && _vm$detalle.img ? _c("div", {
    staticClass: "mt-3 flex justify-center"
  }, [_c("img", {
    staticClass: "w-40 h-40 object-cover rounded-lg border shadow",
    attrs: {
      src: "/storage/".concat(_vm.detalle.img)
    }
  })]) : _vm._e()]), _vm._v(" "), _c("div", {
    staticClass: "flex justify-end gap-3 pt-3 border-t"
  }, [_c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700",
    attrs: {
      type: "button"
    },
    on: {
      click: function click($event) {
        return _vm.$emit("cancel");
      }
    }
  }, [_vm._v("\n        Cancelar\n      ")]), _vm._v(" "), _c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow font-medium",
    attrs: {
      type: "submit"
    }
  }, [_vm._v("\n        " + _vm._s(_vm.submitText) + "\n      ")])])])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=template&id=6b8d767c":
/*!********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=template&id=6b8d767c ***!
  \********************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _vm.abierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
  }, [_c("div", {
    staticClass: "bg-white rounded-lg shadow-lg w-96 p-6"
  }, [_c("h3", {
    staticClass: "text-lg font-semibold mb-4"
  }, [_vm._v("Selecciona los detalles a agregar")]), _vm._v(" "), _c("div", {
    staticClass: "max-h-64 overflow-y-auto"
  }, _vm._l(_vm.detalles, function (detalle, index) {
    return _c("div", {
      key: index,
      staticClass: "flex items-center mb-2"
    }, [_c("input", {
      directives: [{
        name: "model",
        rawName: "v-model",
        value: _vm.detallesSeleccionados,
        expression: "detallesSeleccionados"
      }],
      staticClass: "mr-2",
      attrs: {
        type: "checkbox"
      },
      domProps: {
        value: detalle,
        checked: Array.isArray(_vm.detallesSeleccionados) ? _vm._i(_vm.detallesSeleccionados, detalle) > -1 : _vm.detallesSeleccionados
      },
      on: {
        change: function change($event) {
          var $$a = _vm.detallesSeleccionados,
            $$el = $event.target,
            $$c = $$el.checked ? true : false;
          if (Array.isArray($$a)) {
            var $$v = detalle,
              $$i = _vm._i($$a, $$v);
            if ($$el.checked) {
              $$i < 0 && (_vm.detallesSeleccionados = $$a.concat([$$v]));
            } else {
              $$i > -1 && (_vm.detallesSeleccionados = $$a.slice(0, $$i).concat($$a.slice($$i + 1)));
            }
          } else {
            _vm.detallesSeleccionados = $$c;
          }
        }
      }
    }), _vm._v(" "), _c("span", [_vm._v(_vm._s(detalle.detalle))])]);
  }), 0), _vm._v(" "), _c("div", {
    staticClass: "flex justify-end mt-4 space-x-2"
  }, [_c("button", {
    staticClass: "px-4 py-2 rounded bg-gray-300 hover:bg-gray-400",
    on: {
      click: function click($event) {
        return _vm.$emit("cancel");
      }
    }
  }, [_vm._v("Cancelar")]), _vm._v(" "), _c("button", {
    staticClass: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700",
    on: {
      click: _vm.guardarSeleccion
    }
  }, [_vm._v("Agregar")])])])]) : _vm._e();
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Detalles/Index.vue?vue&type=template&id=ea93cdb0":
/*!*****************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/Detalles/Index.vue?vue&type=template&id=ea93cdb0 ***!
  \*****************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$detalleActual, _vm$detalleActual2;
  var _vm = this,
    _c = _vm._self._c;
  return _c("app-layout", {
    scopedSlots: _vm._u([{
      key: "header",
      fn: function fn() {
        return [_c("h2", {
          staticClass: "font-semibold text-xl text-gray-800 leading-tight"
        }, [_vm._v("\n      Detalles de (Unidad: " + _vm._s(_vm.unidad.nombre) + ")\n    ")])];
      },
      proxy: true
    }])
  }, [_vm._v(" "), _c("div", {
    staticClass: "py-4 max-w-5xl mx-auto flex flex-wrap gap-3"
  }, [_c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow",
    on: {
      click: _vm.abrirModal
    }
  }, [_vm._v("\n      ➕ Nuevo Detalle\n    ")])]), _vm._v(" "), _c("div", {
    staticClass: "max-w-5xl mx-auto p-4 bg-white rounded-xl shadow"
  }, [_c("h3", {
    staticClass: "text-xl font-semibold text-gray-700 mb-4"
  }, [_vm._v("Listado de Detalles")]), _vm._v(" "), _c("table", {
    staticClass: "min-w-full border border-gray-200 rounded-lg overflow-hidden"
  }, [_c("thead", {
    staticClass: "bg-gray-50 text-gray-700"
  }, [_c("tr", [_c("th", {
    staticClass: "border px-4 py-2 text-left"
  }, [_vm._v("Nombre")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 text-left"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 text-center"
  }, [_vm._v("Imagen")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 text-center"
  }, [_vm._v("Acciones")])])]), _vm._v(" "), _c("tbody", {
    staticClass: "text-gray-700"
  }, _vm._l(_vm.detalles, function (detalle) {
    return _c("tr", {
      key: detalle.id,
      staticClass: "hover:bg-gray-50"
    }, [_c("td", {
      staticClass: "border px-4 py-2"
    }, [_vm._v(_vm._s(detalle.detalle))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2"
    }, [_vm._v(_vm._s(detalle.descripcion))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2 text-center"
    }, [detalle.img ? _c("img", {
      staticClass: "h-14 w-14 object-cover rounded-lg shadow-sm mx-auto",
      attrs: {
        src: "/storage/".concat(detalle.img)
      }
    }) : _c("span", {
      staticClass: "text-gray-400 italic"
    }, [_vm._v("Sin imagen")])]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2 text-center space-x-2"
    }, [_c("button", {
      staticClass: "bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm shadow",
      on: {
        click: function click($event) {
          return _vm.editarDetalle(detalle);
        }
      }
    }, [_vm._v("✏️ Editar")]), _vm._v(" "), _c("button", {
      staticClass: "bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm shadow",
      on: {
        click: function click($event) {
          return _vm.desactivarDetalle(detalle.id);
        }
      }
    }, [_vm._v("🛑 Desactivar")])])]);
  }), 0)])]), _vm._v(" "), _vm.modalAbierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50"
  }, [_c("div", {
    staticClass: "bg-white rounded-xl shadow-2xl w-96 p-6 border border-gray-200 animate-fade-in"
  }, [_c("h3", {
    staticClass: "text-lg font-semibold text-gray-700 mb-4"
  }, [_vm._v("\n        " + _vm._s((_vm$detalleActual = _vm.detalleActual) !== null && _vm$detalleActual !== void 0 && _vm$detalleActual.id ? "Editar Detalle" : "Nuevo Detalle") + "\n      ")]), _vm._v(" "), _c("detalle-form", {
    attrs: {
      detalle: _vm.detalleActual,
      tareaId: _vm.tarea.id,
      "unidad-id": _vm.unidad.id,
      "submit-text": (_vm$detalleActual2 = _vm.detalleActual) !== null && _vm$detalleActual2 !== void 0 && _vm$detalleActual2.id ? "Actualizar" : "Guardar"
    },
    on: {
      cancel: _vm.cerrarModal,
      submitted: _vm.cerrarModal
    }
  })], 1)]) : _vm._e(), _vm._v(" "), _c("ListadoDetalles", {
    attrs: {
      detalles: _vm.todosLosDetalles,
      abierto: _vm.modalDetallesAbierto,
      tarea: _vm.tarea,
      unidad: _vm.unidad
    },
    on: {
      cancel: _vm.cerrarModalDetalles,
      seleccionadas: _vm.guardarSeleccionDetalles
    }
  })], 1);
};
var staticRenderFns = [];
render._withStripped = true;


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

/***/ "./resources/js/Components/Detalles/DetalleForm.vue":
/*!**********************************************************!*\
  !*** ./resources/js/Components/Detalles/DetalleForm.vue ***!
  \**********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _DetalleForm_vue_vue_type_template_id_351e6bd3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DetalleForm.vue?vue&type=template&id=351e6bd3 */ "./resources/js/Components/Detalles/DetalleForm.vue?vue&type=template&id=351e6bd3");
/* harmony import */ var _DetalleForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DetalleForm.vue?vue&type=script&lang=js */ "./resources/js/Components/Detalles/DetalleForm.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _DetalleForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _DetalleForm_vue_vue_type_template_id_351e6bd3__WEBPACK_IMPORTED_MODULE_0__["render"],
  _DetalleForm_vue_vue_type_template_id_351e6bd3__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Components/Detalles/DetalleForm.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Components/Detalles/DetalleForm.vue?vue&type=script&lang=js":
/*!**********************************************************************************!*\
  !*** ./resources/js/Components/Detalles/DetalleForm.vue?vue&type=script&lang=js ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DetalleForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./DetalleForm.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/DetalleForm.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DetalleForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Components/Detalles/DetalleForm.vue?vue&type=template&id=351e6bd3":
/*!****************************************************************************************!*\
  !*** ./resources/js/Components/Detalles/DetalleForm.vue?vue&type=template&id=351e6bd3 ***!
  \****************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_DetalleForm_vue_vue_type_template_id_351e6bd3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./DetalleForm.vue?vue&type=template&id=351e6bd3 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/DetalleForm.vue?vue&type=template&id=351e6bd3");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_DetalleForm_vue_vue_type_template_id_351e6bd3__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_DetalleForm_vue_vue_type_template_id_351e6bd3__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/Components/Detalles/ListadoDetalles.vue":
/*!**************************************************************!*\
  !*** ./resources/js/Components/Detalles/ListadoDetalles.vue ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ListadoDetalles_vue_vue_type_template_id_6b8d767c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ListadoDetalles.vue?vue&type=template&id=6b8d767c */ "./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=template&id=6b8d767c");
/* harmony import */ var _ListadoDetalles_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ListadoDetalles.vue?vue&type=script&lang=js */ "./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ListadoDetalles_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _ListadoDetalles_vue_vue_type_template_id_6b8d767c__WEBPACK_IMPORTED_MODULE_0__["render"],
  _ListadoDetalles_vue_vue_type_template_id_6b8d767c__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Components/Detalles/ListadoDetalles.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=script&lang=js":
/*!**************************************************************************************!*\
  !*** ./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=script&lang=js ***!
  \**************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ListadoDetalles_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./ListadoDetalles.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ListadoDetalles_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=template&id=6b8d767c":
/*!********************************************************************************************!*\
  !*** ./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=template&id=6b8d767c ***!
  \********************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_ListadoDetalles_vue_vue_type_template_id_6b8d767c__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./ListadoDetalles.vue?vue&type=template&id=6b8d767c */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Detalles/ListadoDetalles.vue?vue&type=template&id=6b8d767c");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_ListadoDetalles_vue_vue_type_template_id_6b8d767c__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_ListadoDetalles_vue_vue_type_template_id_6b8d767c__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/Pages/Detalles/Index.vue":
/*!***********************************************!*\
  !*** ./resources/js/Pages/Detalles/Index.vue ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_ea93cdb0__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=ea93cdb0 */ "./resources/js/Pages/Detalles/Index.vue?vue&type=template&id=ea93cdb0");
/* harmony import */ var _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js */ "./resources/js/Pages/Detalles/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_ea93cdb0__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_ea93cdb0__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Pages/Detalles/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Pages/Detalles/Index.vue?vue&type=script&lang=js":
/*!***********************************************************************!*\
  !*** ./resources/js/Pages/Detalles/Index.vue?vue&type=script&lang=js ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Detalles/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Pages/Detalles/Index.vue?vue&type=template&id=ea93cdb0":
/*!*****************************************************************************!*\
  !*** ./resources/js/Pages/Detalles/Index.vue?vue&type=template&id=ea93cdb0 ***!
  \*****************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_ea93cdb0__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=ea93cdb0 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Detalles/Index.vue?vue&type=template&id=ea93cdb0");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_ea93cdb0__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_ea93cdb0__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);