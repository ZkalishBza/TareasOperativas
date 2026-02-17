(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[17],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/DashboardTarea.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/Layouts/AppLayout */ "./resources/js/Layouts/AppLayout.vue");
/* harmony import */ var _Components_Unidades_UnidadForm_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/Components/Unidades/UnidadForm.vue */ "./resources/js/Components/Unidades/UnidadForm.vue");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__);



/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    tareas: Array
  },
  components: {
    AppLayout: _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__["default"],
    UnidadForm: _Components_Unidades_UnidadForm_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  data: function data() {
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
    };
  },
  computed: {
    tareasFiltradas: function tareasFiltradas() {
      var _this = this;
      return this.tareas.filter(function (t) {
        return t.tarea.titulo.toLowerCase().includes(_this.filtroTarea.toLowerCase()) && t.tarea.unidad.nombre.toLowerCase().includes(_this.filtroUnidad.toLowerCase()) && t.usuario.name.toLowerCase().includes(_this.filtroEmpleado.toLowerCase()) && (_this.filtroFecha === "" || t.fecha_hora.startsWith(_this.filtroFecha)) && t.asignador.name.toLowerCase().includes(_this.filtroAsignador.toLowerCase());
      });
    }
  },
  methods: {
    filtrarPorFecha: function filtrarPorFecha() {
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__["Inertia"].get(route('dashboardTarea'), {
        fecha: this.filtroFecha
      }, {
        preserveState: true
      });
    },
    limpiarFiltros: function limpiarFiltros() {
      this.filtroTarea = "";
      this.filtroUnidad = "";
      this.filtroEmpleado = "";
      this.filtroFecha = "";
      this.filtroAsignador = "";
    },
    abrirModalInsumos: function abrirModalInsumos(tarea) {
      this.tareaSeleccionada = tarea;
      this.modalInsumosAbierto = true;
    },
    cerrarModalInsumos: function cerrarModalInsumos() {
      this.modalInsumosAbierto = false;
      this.tareaSeleccionada = null;
    },
    abrirModalEvidencias: function abrirModalEvidencias(tarea) {
      this.tareaEvidenciaSeleccionada = tarea;
      this.evidenciaIndex = 0;
      this.modalEvidenciasAbierto = true;
    },
    cerrarModalEvidencias: function cerrarModalEvidencias() {
      this.modalEvidenciasAbierto = false;
      this.tareaEvidenciaSeleccionada = null;
    },
    nextEvidencia: function nextEvidencia() {
      if (!this.tareaEvidenciaSeleccionada) return;
      var total = this.tareaEvidenciaSeleccionada.evidencias.length;
      this.evidenciaIndex = (this.evidenciaIndex + 1) % total;
    },
    prevEvidencia: function prevEvidencia() {
      if (!this.tareaEvidenciaSeleccionada) return;
      var total = this.tareaEvidenciaSeleccionada.evidencias.length;
      this.evidenciaIndex = (this.evidenciaIndex - 1 + total) % total;
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=template&id=a08cbf94":
/*!*****************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/DashboardTarea.vue?vue&type=template&id=a08cbf94 ***!
  \*****************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$tareaEvidenciaSel, _vm$tareaEvidenciaSel2;
  var _vm = this,
    _c = _vm._self._c;
  return _c("app-layout", {
    scopedSlots: _vm._u([{
      key: "header",
      fn: function fn() {
        return [_c("div", {
          staticClass: "flex items-center justify-between"
        }, [_c("h2", {
          staticClass: "font-semibold text-2xl text-gray-800 leading-tight"
        }, [_vm._v("\n          Tareas\n        ")])])];
      },
      proxy: true
    }])
  }, [_vm._v(" "), _c("div", {
    staticClass: "max-w-6xl mx-auto py-6 px-4"
  }, [_c("div", {
    staticClass: "bg-white shadow-md rounded-lg p-4"
  }, [_c("h1", {
    staticClass: "text-xl font-bold mb-4 text-gray-700"
  }, [_vm._v("Listado de Unidades")]), _vm._v(" "), _c("div", {
    staticClass: "overflow-x-auto"
  }, [_c("table", {
    staticClass: "min-w-full border-collapse w-full"
  }, [_c("thead", [_c("tr", {
    staticClass: "bg-gray-100 text-gray-700 uppercase text-sm tracking-wider"
  }, [_c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Tarea")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Unidad")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Empleado")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Fecha")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Asignador")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Hora inicio")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-left"
  }, [_vm._v("Hora fin")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-3 text-center"
  }, [_vm._v("Acciones")])]), _vm._v(" "), _c("tr", {
    staticClass: "bg-white border-b text-xs"
  }, [_c("th", {
    staticClass: "px-2 py-1"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.filtroTarea,
      expression: "filtroTarea"
    }],
    staticClass: "w-full border px-2 py-1 rounded",
    attrs: {
      type: "text",
      placeholder: "Filtrar tarea"
    },
    domProps: {
      value: _vm.filtroTarea
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.filtroTarea = $event.target.value;
      }
    }
  })]), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.filtroUnidad,
      expression: "filtroUnidad"
    }],
    staticClass: "w-full border px-2 py-1 rounded",
    attrs: {
      type: "text",
      placeholder: "Filtrar unidad"
    },
    domProps: {
      value: _vm.filtroUnidad
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.filtroUnidad = $event.target.value;
      }
    }
  })]), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.filtroEmpleado,
      expression: "filtroEmpleado"
    }],
    staticClass: "w-full border px-2 py-1 rounded",
    attrs: {
      type: "text",
      placeholder: "Filtrar empleado"
    },
    domProps: {
      value: _vm.filtroEmpleado
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.filtroEmpleado = $event.target.value;
      }
    }
  })]), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.filtroFecha,
      expression: "filtroFecha"
    }],
    staticClass: "w-full border px-2 py-1 rounded",
    attrs: {
      type: "date"
    },
    domProps: {
      value: _vm.filtroFecha
    },
    on: {
      change: _vm.filtrarPorFecha,
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.filtroFecha = $event.target.value;
      }
    }
  })]), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1"
  }, [_c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.filtroAsignador,
      expression: "filtroAsignador"
    }],
    staticClass: "w-full border px-2 py-1 rounded",
    attrs: {
      type: "text",
      placeholder: "Filtrar asignador"
    },
    domProps: {
      value: _vm.filtroAsignador
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.filtroAsignador = $event.target.value;
      }
    }
  })]), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1"
  }), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1"
  }), _vm._v(" "), _c("th", {
    staticClass: "px-2 py-1 text-center"
  }, [_c("button", {
    staticClass: "bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300",
    on: {
      click: _vm.limpiarFiltros
    }
  }, [_vm._v("\n                    ✖\n                  ")])])])]), _vm._v(" "), _c("tbody", {
    staticClass: "text-gray-600 text-sm"
  }, _vm._l(_vm.tareasFiltradas, function (tarea) {
    return _c("tr", {
      key: tarea.id,
      staticClass: "border-b hover:bg-gray-50 transition"
    }, [_c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.tarea.titulo))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.tarea.unidad.nombre))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.usuario.name))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.fecha_hora))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.asignador.name))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.tarea_inicio))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v(_vm._s(tarea.tarea_fin))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2 text-center space-x-2"
    }, [_c("div", {
      staticClass: "flex items-center justify-center gap-2"
    }, [_c("button", {
      staticClass: "bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700",
      on: {
        click: function click($event) {
          return _vm.abrirModalEvidencias(tarea);
        }
      }
    }, [_vm._v("\n      Evidencias\n    ")]), _vm._v(" "), _c("button", {
      staticClass: "bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700",
      on: {
        click: function click($event) {
          return _vm.cerrarTarea(tarea);
        }
      }
    }, [_vm._v("\n      Cerrar\n    ")])])])]);
  }), 0)])]), _vm._v(" "), _vm.modalInsumosAbierto ? _c("div", {
    staticClass: "fixed inset-0 flex items-center justify-center z-50"
  }, [_c("div", {
    staticClass: "absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity",
    on: {
      click: function click($event) {
        return _vm.cerrarModalInsumos();
      }
    }
  }), _vm._v(" "), _c("div", {
    staticClass: "relative bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 animation-slide-up border border-gray-200"
  }, [_c("div", {
    staticClass: "flex justify-between items-center border-b pb-3 mb-4"
  }, [_c("h2", {
    staticClass: "text-lg font-bold text-gray-800 flex items-center gap-2"
  }, [_vm._v("\n        📦 Insumos Usados\n      ")]), _vm._v(" "), _c("button", {
    staticClass: "text-gray-500 hover:text-gray-700 text-xl font-semibold",
    on: {
      click: function click($event) {
        return _vm.cerrarModalInsumos();
      }
    }
  }, [_vm._v("\n        ✕\n      ")])]), _vm._v(" "), _c("div", {
    staticClass: "overflow-x-auto"
  }, [_c("table", {
    staticClass: "min-w-full text-sm"
  }, [_c("thead", [_c("tr", {
    staticClass: "bg-gray-100 text-gray-700 text-xs uppercase tracking-wide"
  }, [_c("th", {
    staticClass: "px-4 py-2 text-left rounded-tl-lg"
  }, [_vm._v("Insumo")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-2 text-left rounded-tr-lg"
  }, [_vm._v("Cantidad")])])]), _vm._v(" "), _c("tbody", [_vm._l(_vm.tareaSeleccionada.insumos, function (insumo) {
    var _insumo$insumo;
    return _c("tr", {
      key: insumo.id,
      staticClass: "border-b hover:bg-gray-50 transition"
    }, [_c("td", {
      staticClass: "px-4 py-2"
    }, [_vm._v("\n              " + _vm._s((_insumo$insumo = insumo.insumo) === null || _insumo$insumo === void 0 ? void 0 : _insumo$insumo.nombre) + "\n            ")]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2"
    }, [_c("span", {
      staticClass: "bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold"
    }, [_vm._v("\n                " + _vm._s(insumo.cantidad) + "\n              ")])])]);
  }), _vm._v(" "), _vm.tareaSeleccionada.insumos.length === 0 ? _c("tr", [_c("td", {
    staticClass: "text-center py-4 text-gray-500 italic",
    attrs: {
      colspan: "2"
    }
  }, [_vm._v("\n              No hay insumos registrados\n            ")])]) : _vm._e()], 2)])]), _vm._v(" "), _c("div", {
    staticClass: "mt-5 flex justify-end"
  }, [_c("button", {
    staticClass: "bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition font-semibold",
    on: {
      click: function click($event) {
        return _vm.cerrarModalInsumos();
      }
    }
  }, [_vm._v("\n        Cerrar\n      ")])])])]) : _vm._e(), _vm._v(" "), _vm.modalEvidenciasAbierto ? _c("div", {
    staticClass: "fixed inset-0 flex items-center justify-center z-50"
  }, [_c("div", {
    staticClass: "absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm",
    on: {
      click: function click($event) {
        return _vm.cerrarModalEvidencias();
      }
    }
  }), _vm._v(" "), _c("div", {
    staticClass: "relative bg-white w-full max-w-2xl p-5 rounded-2xl shadow-xl animation-slide-up border border-gray-200"
  }, [_c("div", {
    staticClass: "flex justify-between items-center mb-3 border-b pb-2"
  }, [_c("h2", {
    staticClass: "text-lg font-bold text-gray-800"
  }, [_vm._v("\n        📸 Evidencias\n      ")]), _vm._v(" "), _c("button", {
    staticClass: "text-gray-600 hover:text-gray-900 text-xl",
    on: {
      click: function click($event) {
        return _vm.cerrarModalEvidencias();
      }
    }
  }, [_vm._v("\n        ✕\n      ")])]), _vm._v(" "), _c("div", {
    staticClass: "relative flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden h-72"
  }, [(_vm$tareaEvidenciaSel = _vm.tareaEvidenciaSeleccionada) !== null && _vm$tareaEvidenciaSel !== void 0 && _vm$tareaEvidenciaSel.evidencias[_vm.evidenciaIndex] ? _c("a", {
    staticClass: "absolute top-2 right-2 bg-white/80 hover:bg-white text-gray-800 px-3 py-1 text-xs rounded shadow",
    attrs: {
      href: "/storage/" + _vm.tareaEvidenciaSeleccionada.evidencias[_vm.evidenciaIndex].url,
      target: "_blank"
    },
    on: {
      click: function click($event) {
        $event.stopPropagation();
      }
    }
  }, [_vm._v("\n        Abrir\n      ")]) : _vm._e(), _vm._v(" "), (_vm$tareaEvidenciaSel2 = _vm.tareaEvidenciaSeleccionada) !== null && _vm$tareaEvidenciaSel2 !== void 0 && _vm$tareaEvidenciaSel2.evidencias[_vm.evidenciaIndex] ? _c("img", {
    staticClass: "max-h-full object-contain transition-all duration-300",
    attrs: {
      src: "/storage/" + _vm.tareaEvidenciaSeleccionada.evidencias[_vm.evidenciaIndex].url
    }
  }) : _vm._e(), _vm._v(" "), _c("button", {
    staticClass: "absolute left-2 bg-white/70 hover:bg-white text-gray-700 font-bold px-2 py-1 rounded-full shadow",
    on: {
      click: function click($event) {
        $event.stopPropagation();
        return _vm.prevEvidencia.apply(null, arguments);
      }
    }
  }, [_vm._v("\n        ‹\n      ")]), _vm._v(" "), _c("button", {
    staticClass: "absolute right-2 bg-white/70 hover:bg-white text-gray-700 font-bold px-2 py-1 rounded-full shadow",
    on: {
      click: function click($event) {
        $event.stopPropagation();
        return _vm.nextEvidencia.apply(null, arguments);
      }
    }
  }, [_vm._v("\n        ›\n      ")])]), _vm._v(" "), _c("div", {
    staticClass: "mt-3 text-center text-gray-600 text-sm"
  }, [_vm._v("\n      " + _vm._s(_vm.evidenciaIndex + 1) + " / " + _vm._s(_vm.tareaEvidenciaSeleccionada.evidencias.length) + "\n    ")])])]) : _vm._e()])])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css":
/*!**************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, ".animation-slide-up {\n  animation: slideUp .25s ease-out;\n}\n@keyframes slideUp {\n0% { transform: translateY(20px); opacity: 0;\n}\n100% { transform: translateY(0); opacity: 1;\n}\n}\r\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../node_modules/css-loader??ref--6-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--6-2!../../../node_modules/vue-loader/lib??vue-loader-options!./DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css");

if(typeof content === 'string') content = [[module.i, content, '']];

var transform;
var insertInto;



var options = {"hmr":true}

options.transform = transform
options.insertInto = undefined;

var update = __webpack_require__(/*! ../../../node_modules/style-loader/lib/addStyles.js */ "./node_modules/style-loader/lib/addStyles.js")(content, options);

if(content.locals) module.exports = content.locals;

if(false) {}

/***/ }),

/***/ "./resources/js/Pages/DashboardTarea.vue":
/*!***********************************************!*\
  !*** ./resources/js/Pages/DashboardTarea.vue ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _DashboardTarea_vue_vue_type_template_id_a08cbf94__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DashboardTarea.vue?vue&type=template&id=a08cbf94 */ "./resources/js/Pages/DashboardTarea.vue?vue&type=template&id=a08cbf94");
/* harmony import */ var _DashboardTarea_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DashboardTarea.vue?vue&type=script&lang=js */ "./resources/js/Pages/DashboardTarea.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _DashboardTarea_vue_vue_type_style_index_0_id_a08cbf94_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css */ "./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _DashboardTarea_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _DashboardTarea_vue_vue_type_template_id_a08cbf94__WEBPACK_IMPORTED_MODULE_0__["render"],
  _DashboardTarea_vue_vue_type_template_id_a08cbf94__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Pages/DashboardTarea.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Pages/DashboardTarea.vue?vue&type=script&lang=js":
/*!***********************************************************************!*\
  !*** ./resources/js/Pages/DashboardTarea.vue?vue&type=script&lang=js ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./DashboardTarea.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css":
/*!*******************************************************************************************!*\
  !*** ./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_style_index_0_id_a08cbf94_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/style-loader!../../../node_modules/css-loader??ref--6-1!../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../node_modules/postcss-loader/src??ref--6-2!../../../node_modules/vue-loader/lib??vue-loader-options!./DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=style&index=0&id=a08cbf94&lang=css");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_style_index_0_id_a08cbf94_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_style_index_0_id_a08cbf94_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_style_index_0_id_a08cbf94_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_style_index_0_id_a08cbf94_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./resources/js/Pages/DashboardTarea.vue?vue&type=template&id=a08cbf94":
/*!*****************************************************************************!*\
  !*** ./resources/js/Pages/DashboardTarea.vue?vue&type=template&id=a08cbf94 ***!
  \*****************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_template_id_a08cbf94__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../node_modules/vue-loader/lib??vue-loader-options!./DashboardTarea.vue?vue&type=template&id=a08cbf94 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/DashboardTarea.vue?vue&type=template&id=a08cbf94");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_template_id_a08cbf94__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_DashboardTarea_vue_vue_type_template_id_a08cbf94__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);