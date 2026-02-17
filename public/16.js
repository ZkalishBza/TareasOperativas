(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[16],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=script&lang=js":
/*!******************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=script&lang=js ***!
  \******************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/Layouts/AppLayout */ "./resources/js/Layouts/AppLayout.vue");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_2__);
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }



/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    tareas: Array,
    insumos: Array
  },
  components: {
    AppLayout: _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__["default"]
  },
  data: function data() {
    return {
      modalAbierto: false,
      modalInsumoAbierto: false,
      tareaSeleccionada: null,
      usuarioTareaId: null,
      statusTarea: null,
      insumosTarea: [],
      insumosSeleccionados: []
    };
  },
  computed: {
    fechaActual: function fechaActual() {
      var now = new Date();
      var year = now.getFullYear();
      var month = String(now.getMonth() + 1).padStart(2, '0'); // +1 porque los meses van 0-11
      var day = String(now.getDate()).padStart(2, '0');
      return "".concat(day, "-").concat(month, "-").concat(year);
    }
  },
  methods: {
    abrirModal: function abrirModal(tarea) {
      var _tarea$usuario_tareas,
        _this = this;
      // Guardar el usuario_tarea_id (el primero por ahora)
      this.usuarioTareaId = ((_tarea$usuario_tareas = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas === void 0 ? void 0 : _tarea$usuario_tareas.id) || null;
      this.statusTarea = tarea.usuario_tareas[0].status;
      // Traer la tarea usuarioTarea detalles actualizados desde el backend
      axios__WEBPACK_IMPORTED_MODULE_2___default.a.get(route('usuarioTarea.getDetalles', {
        id: tarea.id
      })).then(function (res) {
        _this.tareaSeleccionada = res.data.tarea;
        _this.modalAbierto = true;
      })["catch"](function (err) {
        console.error('Error al cargar los detalles:', err);
        // Si falla, usar los datos locales
        _this.tareaSeleccionada = tarea;
      });
    },
    abrirModalInsumos: function abrirModalInsumos() {
      var _this2 = this;
      this.modalInsumoAbierto = true;
      axios__WEBPACK_IMPORTED_MODULE_2___default.a.get(route('usuarioTarea.obtenerInsumos', {
        id: this.usuarioTareaId
      })).then(function (res) {
        _this2.insumosTarea = res.data.insumos;
      })["catch"](function () {
        _this2.insumosTarea = [];
      });
      this.insumosSeleccionados = [{
        insumo_id: '',
        cantidad: 1
      }];
    },
    cerrarModalInsumos: function cerrarModalInsumos() {
      this.modalInsumoAbierto = false;
    },
    guardarInsumos: function guardarInsumos() {
      var _this3 = this;
      if (!this.insumosSeleccionados.length) return alert('Agrega al menos uno');
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__["Inertia"].post(route('usuarioTarea.guardarInsumos'), {
        usuario_tarea_id: this.usuarioTareaId,
        insumos: this.insumosSeleccionados
      }, {
        onSuccess: function onSuccess() {
          var _this3$insumosTarea;
          (_this3$insumosTarea = _this3.insumosTarea).push.apply(_this3$insumosTarea, _toConsumableArray(_this3.insumosSeleccionados.map(function (n) {
            return {
              insumo: _this3.insumos.find(function (i) {
                return i.id === n.insumo_id;
              }),
              cantidad: n.cantidad
            };
          })));
          _this3.insumosSeleccionados = [{
            insumo_id: '',
            cantidad: 1
          }];
          alert('✅ Guardado');
        },
        onError: function onError() {
          return alert('❌ Error al guardar');
        }
      });
    },
    eliminarInsumo: function eliminarInsumo(pivoteId) {
      var _this4 = this;
      console.log(this.insumosTarea);
      console.log("pivoteId");
      if (!confirm('¿Eliminar este insumo?')) return;
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__["Inertia"].post(route('usuarioTarea.eliminarInsumo'), {
        id: pivoteId
      }, {
        onSuccess: function onSuccess() {
          _this4.insumosTarea = _this4.insumosTarea.filter(function (i) {
            return i.id !== pivoteId;
          });
          alert('✅ Insumo eliminado');
        },
        onError: function onError() {
          return alert('❌ Error al eliminar el insumo');
        }
      });
      console.log(this.insumosTarea);
    },
    cerrarModal: function cerrarModal() {
      this.modalAbierto = false;
      this.tareaSeleccionada = null;
    },
    tomarTarea: function tomarTarea(usuarioTareaId) {
      var _this5 = this;
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__["Inertia"].post(route('usuarioTarea.iniciarTarea', {
        id: usuarioTareaId
      }),
      // ✅ pasamos el id aquí
      {
        usuario_tarea_id: usuarioTareaId
      },
      // datos adicionales que tu controlador necesite
      {
        onSuccess: function onSuccess() {
          alert('✅ Tarea iniciada');
          _this5.statusTarea = 'Tarea Tomada';
          _this5.usuarioTareaId = usuarioTareaId;
          _this5.recargarDetalle(_this5.usuarioTareaId);
        },
        onError: function onError() {
          return alert('❌ Error al iniciar la tarea');
        }
      });
    },
    // Subir evidencia
    subirEvidencia: function subirEvidencia(event) {
      var _this6 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var file, formData;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              if (_this6.usuarioTareaId) {
                _context.n = 1;
                break;
              }
              alert('Primero debes tomar la tarea');
              return _context.a(2);
            case 1:
              file = event.target.files[0];
              if (file) {
                _context.n = 2;
                break;
              }
              return _context.a(2);
            case 2:
              formData = new FormData();
              formData.append('imagen', file);
              formData.append('usuario_tarea_id', _this6.usuarioTareaId);

              // Se usa Inertia para POST
              _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__["Inertia"].post(route('usuarioTarea.subir'), formData, {
                onSuccess: function onSuccess() {
                  alert('📸 Evidencia subida');
                  // Aquí podrías refrescar los detalles
                  _this6.recargarDetalle(_this6.usuarioTareaId);
                },
                onError: function onError() {
                  return alert('❌ Error al subir la evidencia');
                }
              });
            case 3:
              return _context.a(2);
          }
        }, _callee);
      }))();
    },
    finalizarTarea: function finalizarTarea(usuarioTareaId) {
      var _this7 = this;
      _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_1__["Inertia"].post(route('usuarioTarea.finalizar', {
        id: usuarioTareaId
      }),
      // ✅ pasamos el id aquí
      {
        usuario_tarea_id: usuarioTareaId
      },
      // datos adicionales que tu controlador necesite
      {
        onSuccess: function onSuccess() {
          alert('🕒 Tarea finalizada');
          _this7.statusTarea = 'Tarea Finalizada';
          _this7.usuarioTareaId = usuarioTareaId;
          _this7.recargarDetalle(_this7.usuarioTareaId);
        },
        onError: function onError() {
          return alert('❌ Error al finalizar la tarea');
        }
      });
    },
    recargarDetalle: function recargarDetalle(usuarioDetalleId) {
      var _this8 = this;
      axios__WEBPACK_IMPORTED_MODULE_2___default.a.get(route('usuarioTarea.getDetalles', {
        id: this.tareaSeleccionada.id
      })).then(function (res) {
        _this8.tareaSeleccionada.detalles = res.data.tarea.detalles;
      })["catch"](function (err) {
        return console.error(err);
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=template&id=627c147e&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=template&id=627c147e&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$tareaSeleccionada, _vm$tareaSeleccionada2;
  var _vm = this,
    _c = _vm._self._c;
  return _c("app-layout", {
    scopedSlots: _vm._u([{
      key: "header",
      fn: function fn() {
        return [_c("h2", {
          staticClass: "font-semibold text-xl text-gray-800 leading-tight text-center md:text-left"
        }, [_vm._v("\n       📋 Mis tareas \n      ")])];
      },
      proxy: true
    }])
  }, [_vm._v(" "), _c("div", {
    staticClass: "max-w-4xl mx-auto p-4"
  }, [_c("h2", {
    staticClass: "text-lg mb-4 font-semibold text-gray-700"
  }, [_vm._v("\n        Listado de mis tareas: " + _vm._s(_vm.fechaActual) + "\n      ")]), _vm._v(" "), _c("div", {
    staticClass: "grid gap-3 md:hidden"
  }, _vm._l(_vm.tareas, function (tarea) {
    var _tarea$usuario_tareas, _tarea$usuario_tareas2, _tarea$usuario_tareas3, _tarea$usuario_tareas4, _tarea$usuario_tareas5, _tarea$usuario_tareas6;
    return _c("div", {
      key: tarea.id,
      staticClass: "bg-white p-4 rounded-xl shadow hover:shadow-lg transition border border-gray-200"
    }, [_c("h3", {
      staticClass: "text-base font-bold text-gray-800 mb-2"
    }, [_vm._v("\n      " + _vm._s(tarea.titulo) + "\n    ")]), _vm._v(" "), _c("div", {
      staticClass: "text-sm text-gray-600 space-y-1"
    }, [_c("p", [_c("span", {
      staticClass: "font-semibold"
    }, [_vm._v("Unidad:")]), _vm._v(" " + _vm._s((_tarea$usuario_tareas = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas === void 0 || (_tarea$usuario_tareas = _tarea$usuario_tareas.usuario) === null || _tarea$usuario_tareas === void 0 || (_tarea$usuario_tareas = _tarea$usuario_tareas.unidad) === null || _tarea$usuario_tareas === void 0 ? void 0 : _tarea$usuario_tareas.nombre))]), _vm._v(" "), _c("p", [_c("span", {
      staticClass: "font-semibold"
    }, [_vm._v("Hora:")]), _vm._v(" " + _vm._s((_tarea$usuario_tareas2 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas2 === void 0 ? void 0 : _tarea$usuario_tareas2.fecha_hora.split(" ")[1].slice(0, 5)))]), _vm._v(" "), _c("p", [_c("span", {
      staticClass: "font-semibold"
    }, [_vm._v("Estado:")]), _vm._v(" "), _c("span", {
      staticClass: "px-2 py-0.5 rounded text-white text-xs",
      "class": {
        "bg-gray-500": ((_tarea$usuario_tareas3 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas3 === void 0 ? void 0 : _tarea$usuario_tareas3.status) == "Sin Tomar",
        "bg-blue-600": ((_tarea$usuario_tareas4 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas4 === void 0 ? void 0 : _tarea$usuario_tareas4.status) == "Tarea Tomada",
        "bg-green-600": ((_tarea$usuario_tareas5 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas5 === void 0 ? void 0 : _tarea$usuario_tareas5.status) == "Tarea Finalizada"
      }
    }, [_vm._v("\n          " + _vm._s((_tarea$usuario_tareas6 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas6 === void 0 ? void 0 : _tarea$usuario_tareas6.status) + "\n        ")])])]), _vm._v(" "), _c("button", {
      staticClass: "mt-3 bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium",
      on: {
        click: function click($event) {
          return _vm.abrirModal(tarea);
        }
      }
    }, [_vm._v("\n      Ver Detalles\n    ")])]);
  }), 0), _vm._v(" "), _c("div", {
    staticClass: "hidden md:block"
  }, [_c("div", {
    staticClass: "max-w-5xl mx-auto p-6 bg-white shadow-md rounded-xl"
  }, [_c("h1", {
    staticClass: "text-xl font-semibold mb-4 text-gray-700"
  }, [_vm._v("Listado de Tareas")]), _vm._v(" "), _c("div", {
    staticClass: "overflow-x-auto rounded-lg border border-gray-200"
  }, [_c("table", {
    staticClass: "min-w-full text-sm text-left"
  }, [_c("thead", {
    staticClass: "bg-gray-50 text-gray-700 uppercase text-xs font-semibold"
  }, [_c("tr", [_c("th", {
    staticClass: "px-4 py-2 border"
  }, [_vm._v("Tarea")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-2 border"
  }, [_vm._v("Unidad")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-2 border"
  }, [_vm._v("Hora")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-2 border"
  }, [_vm._v("Estado")]), _vm._v(" "), _c("th", {
    staticClass: "px-4 py-2 border text-center"
  }, [_vm._v("Acciones")])])]), _vm._v(" "), _c("tbody", _vm._l(_vm.tareas, function (tarea) {
    var _tarea$usuario_tareas7, _tarea$usuario_tareas8, _tarea$usuario_tareas9;
    return _c("tr", {
      key: tarea.id,
      staticClass: "hover:bg-gray-50 transition"
    }, [_c("td", {
      staticClass: "px-4 py-2 border"
    }, [_vm._v(_vm._s(tarea.titulo))]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2 border"
    }, [_vm._v("\n              " + _vm._s((_tarea$usuario_tareas7 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas7 === void 0 || (_tarea$usuario_tareas7 = _tarea$usuario_tareas7.usuario) === null || _tarea$usuario_tareas7 === void 0 || (_tarea$usuario_tareas7 = _tarea$usuario_tareas7.unidad) === null || _tarea$usuario_tareas7 === void 0 ? void 0 : _tarea$usuario_tareas7.nombre) + "\n            ")]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2 border"
    }, [_vm._v("\n              " + _vm._s((_tarea$usuario_tareas8 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas8 === void 0 ? void 0 : _tarea$usuario_tareas8.fecha_hora.split(" ")[1].slice(0, 5)) + "\n            ")]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2 border"
    }, [_vm._v("\n              " + _vm._s((_tarea$usuario_tareas9 = tarea.usuario_tareas[0]) === null || _tarea$usuario_tareas9 === void 0 ? void 0 : _tarea$usuario_tareas9.status) + "\n            ")]), _vm._v(" "), _c("td", {
      staticClass: "px-4 py-2 border text-center space-x-2"
    }, [_c("button", {
      staticClass: "bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition shadow",
      on: {
        click: function click($event) {
          return _vm.abrirModal(tarea);
        }
      }
    }, [_vm._v("\n                🔍 Ver Detalles\n              ")])])]);
  }), 0)])])])])]), _vm._v(" "), _vm.modalAbierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
  }, [_c("div", {
    staticClass: "bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative max-h-[90vh] overflow-auto animate-fade-in-up"
  }, [_c("button", {
    staticClass: "absolute top-3 right-3 text-gray-600 hover:text-gray-800 text-lg font-bold",
    on: {
      click: _vm.cerrarModal
    }
  }, [_vm._v("\n          ✕\n        ")]), _vm._v(" "), _c("h3", {
    staticClass: "text-2xl font-bold text-center text-gray-800 mb-4"
  }, [_vm._v("\n          " + _vm._s(((_vm$tareaSeleccionada = _vm.tareaSeleccionada) === null || _vm$tareaSeleccionada === void 0 ? void 0 : _vm$tareaSeleccionada.titulo) || "") + "\n        ")]), _vm._v(" "), _c("table", {
    staticClass: "min-w-full text-sm mb-6 border border-gray-200 rounded"
  }, [_c("thead", {
    staticClass: "bg-gray-100"
  }, [_c("tr", [_c("th", {
    staticClass: "border px-2 py-1"
  }, [_vm._v("Detalle")]), _vm._v(" "), _c("th", {
    staticClass: "border px-2 py-1"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("th", {
    staticClass: "border px-2 py-1"
  }, [_vm._v("Imagen")])])]), _vm._v(" "), _c("tbody", _vm._l(_vm.tareaSeleccionada.detalles, function (detalle) {
    return _c("tr", {
      key: detalle.id
    }, [_c("td", {
      staticClass: "border px-2 py-1"
    }, [_vm._v(_vm._s(detalle.detalle))]), _vm._v(" "), _c("td", {
      staticClass: "border px-2 py-1"
    }, [_vm._v(_vm._s(detalle.descripcion || "—"))]), _vm._v(" "), _c("td", {
      staticClass: "border px-2 py-1 text-center"
    }, [detalle.img ? _c("img", {
      staticClass: "w-20 h-20 object-cover mx-auto rounded border",
      attrs: {
        src: "/storage/".concat(detalle.img)
      }
    }) : _c("span", {
      staticClass: "text-gray-400 italic"
    }, [_vm._v("Sin imagen")])])]);
  }), 0)]), _vm._v(" "), _c("div", {
    staticClass: "flex flex-col gap-3 items-center"
  }, [_vm.statusTarea == "Sin Tomar" ? _c("button", {
    staticClass: "bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition w-full",
    on: {
      click: function click($event) {
        return _vm.tomarTarea(_vm.usuarioTareaId);
      }
    }
  }, [_vm._v("\n            ▶ Tomar tarea\n          ")]) : _vm._e(), _vm._v(" "), _vm.statusTarea == "Tarea Tomada" ? _c("label", {
    staticClass: "bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 w-full text-center",
    attrs: {
      "for": "upload-global"
    }
  }, [_vm._v("\n            📸 Subir Evidencia\n          ")]) : _vm._e(), _vm._v(" "), _c("input", {
    staticClass: "hidden",
    attrs: {
      type: "file",
      id: "upload-global",
      accept: "image/*",
      capture: "environment"
    },
    on: {
      change: function change($event) {
        return _vm.subirEvidencia($event);
      }
    }
  }), _vm._v(" "), _vm.statusTarea == "Tarea Tomada" ? _c("button", {
    staticClass: "bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition w-full",
    on: {
      click: _vm.abrirModalInsumos
    }
  }, [_vm._v("\n            ➕ Añadir Insumos\n          ")]) : _vm._e(), _vm._v(" "), _vm.statusTarea == "Tarea Tomada" ? _c("button", {
    staticClass: "bg-emerald-600 text-black px-4 py-2 rounded-lg hover:bg-emerald-700 w-full flex items-center justify-center gap-2",
    on: {
      click: function click($event) {
        return _vm.finalizarTarea(_vm.usuarioTareaId);
      }
    }
  }, [_vm._v("\n            ✅ Finalizar tarea\n          ")]) : _vm._e(), _vm._v(" "), _vm.statusTarea == "Tarea Finalizada" ? _c("span", {
    staticClass: "text-gray-500 italic"
  }, [_vm._v("\n            ✔ Tarea finalizada\n          ")]) : _vm._e(), _vm._v(" "), _c("button", {
    staticClass: "bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 w-full",
    on: {
      click: _vm.cerrarModal
    }
  }, [_vm._v("\n            Cerrar\n          ")])])])]) : _vm._e(), _vm._v(" "), _vm.modalInsumoAbierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
  }, [_c("div", {
    staticClass: "bg-white p-6 rounded-2xl shadow-2xl w-full max-w-2xl relative overflow-auto max-h-[90vh] animate-fade-in-up"
  }, [_c("button", {
    staticClass: "absolute top-2 right-2 text-gray-600 hover:text-gray-800 text-xl font-bold",
    on: {
      click: _vm.cerrarModalInsumos
    }
  }, [_vm._v("\n          ✕\n        ")]), _vm._v(" "), _c("h3", {
    staticClass: "text-2xl font-bold text-center text-gray-800 mb-3"
  }, [_vm._v(_vm._s((_vm$tareaSeleccionada2 = _vm.tareaSeleccionada) === null || _vm$tareaSeleccionada2 === void 0 ? void 0 : _vm$tareaSeleccionada2.titulo))]), _vm._v(" "), _vm.insumosTarea.length ? _c("div", {
    staticClass: "mb-4"
  }, [_c("h4", {
    staticClass: "font-semibold mb-2"
  }, [_vm._v("Insumos asignados:")]), _vm._v(" "), _vm._l(_vm.insumosTarea, function (item) {
    return _c("div", {
      key: item.id,
      staticClass: "flex justify-between items-center p-2 border rounded-lg mb-1 bg-gray-50"
    }, [_c("span", {
      staticClass: "font-medium"
    }, [_vm._v(_vm._s(item.insumo.nombre))]), _vm._v(" "), _c("span", {
      staticClass: "text-gray-600 mx-2"
    }, [_vm._v("x " + _vm._s(item.cantidad))]), _vm._v(" "), _c("button", {
      staticClass: "bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-sm rounded-md",
      on: {
        click: function click($event) {
          return _vm.eliminarInsumo(item.id);
        }
      }
    }, [_vm._v("\n              🗑 Eliminar\n            ")])]);
  })], 2) : _vm._e(), _vm._v(" "), _c("h4", {
    staticClass: "font-semibold mb-2"
  }, [_vm._v("Agregar insumos:")]), _vm._v(" "), _vm._l(_vm.insumosSeleccionados, function (nuevo, index) {
    return _c("div", {
      key: index,
      staticClass: "flex gap-2 mb-1 items-center"
    }, [_c("select", {
      directives: [{
        name: "model",
        rawName: "v-model",
        value: nuevo.insumo_id,
        expression: "nuevo.insumo_id"
      }],
      staticClass: "border rounded px-2 py-1 flex-1",
      on: {
        change: function change($event) {
          var $$selectedVal = Array.prototype.filter.call($event.target.options, function (o) {
            return o.selected;
          }).map(function (o) {
            var val = "_value" in o ? o._value : o.value;
            return val;
          });
          _vm.$set(nuevo, "insumo_id", $event.target.multiple ? $$selectedVal : $$selectedVal[0]);
        }
      }
    }, [_c("option", {
      attrs: {
        disabled: "",
        value: ""
      }
    }, [_vm._v("Seleccione insumo")]), _vm._v(" "), _vm._l(_vm.insumos, function (insumo) {
      return _c("option", {
        key: insumo.id,
        domProps: {
          value: insumo.id
        }
      }, [_vm._v(_vm._s(insumo.nombre))]);
    })], 2), _vm._v(" "), _c("input", {
      directives: [{
        name: "model",
        rawName: "v-model.number",
        value: nuevo.cantidad,
        expression: "nuevo.cantidad",
        modifiers: {
          number: true
        }
      }],
      staticClass: "border rounded px-2 py-1 w-24",
      attrs: {
        type: "number",
        min: "1"
      },
      domProps: {
        value: nuevo.cantidad
      },
      on: {
        input: function input($event) {
          if ($event.target.composing) return;
          _vm.$set(nuevo, "cantidad", _vm._n($event.target.value));
        },
        blur: function blur($event) {
          return _vm.$forceUpdate();
        }
      }
    }), _vm._v(" "), _c("button", {
      staticClass: "bg-red-500 text-white px-2 py-1 rounded",
      on: {
        click: function click($event) {
          return _vm.insumosSeleccionados.splice(index, 1);
        }
      }
    }, [_vm._v("\n            ❌\n          ")])]);
  }), _vm._v(" "), _c("button", {
    staticClass: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full mb-3",
    on: {
      click: function click($event) {
        return _vm.insumosSeleccionados.push({
          insumo_id: "",
          cantidad: 1
        });
      }
    }
  }, [_vm._v("\n          ➕ Agregar otro insumo\n        ")]), _vm._v(" "), _c("div", {
    staticClass: "flex gap-2 justify-end"
  }, [_c("button", {
    staticClass: "bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700",
    on: {
      click: _vm.guardarInsumos
    }
  }, [_vm._v("Guardar")]), _vm._v(" "), _c("button", {
    staticClass: "bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600",
    on: {
      click: _vm.cerrarModalInsumos
    }
  }, [_vm._v("Cerrar")])])], 2)]) : _vm._e()]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, "@keyframes fade-in-up-627c147e {\nfrom { opacity: 0; transform: translateY(15px);\n}\nto { opacity: 1; transform: translateY(0);\n}\n}\n.animate-fade-in-up[data-v-627c147e] { animation: fade-in-up-627c147e .25s ease-out;\n}\r\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css");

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

/***/ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue":
/*!**********************************************************!*\
  !*** ./resources/js/Pages/UsuarioTareaInsumos/Index.vue ***!
  \**********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_627c147e_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=627c147e&scoped=true */ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=template&id=627c147e&scoped=true");
/* harmony import */ var _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js */ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _Index_vue_vue_type_style_index_0_id_627c147e_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css */ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_627c147e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_627c147e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "627c147e",
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Pages/UsuarioTareaInsumos/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=script&lang=js":
/*!**********************************************************************************!*\
  !*** ./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=script&lang=js ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css":
/*!******************************************************************************************************************!*\
  !*** ./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css ***!
  \******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_627c147e_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader!../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=style&index=0&id=627c147e&scoped=true&lang=css");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_627c147e_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_627c147e_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_627c147e_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_style_index_0_id_627c147e_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=template&id=627c147e&scoped=true":
/*!****************************************************************************************************!*\
  !*** ./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=template&id=627c147e&scoped=true ***!
  \****************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_627c147e_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=627c147e&scoped=true */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/UsuarioTareaInsumos/Index.vue?vue&type=template&id=627c147e&scoped=true");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_627c147e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_627c147e_scoped_true__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);