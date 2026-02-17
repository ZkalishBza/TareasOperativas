(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[12],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=script&lang=js":
/*!*****************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Insumos/insumosForm.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @inertiajs/inertia */ "./node_modules/@inertiajs/inertia/dist/index.js");
/* harmony import */ var _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    insumo: Object,
    submitText: {
      type: String,
      "default": 'Guardar'
    }
  },
  data: function data() {
    var _this$insumo, _this$insumo2;
    return {
      form: {
        nombre: ((_this$insumo = this.insumo) === null || _this$insumo === void 0 ? void 0 : _this$insumo.nombre) || '',
        descripcion: ((_this$insumo2 = this.insumo) === null || _this$insumo2 === void 0 ? void 0 : _this$insumo2.descripcion) || '',
        password: ''
      },
      errors: {}
    };
  },
  methods: {
    submit: function submit() {
      var _this$insumo3,
        _this = this;
      this.errors = {};

      // Validaciones simples
      if (!this.form.nombre) this.errors.nombre = 'El nombre es obligatorio.';
      if (!this.form.descripcion) this.errors.descripcion = 'El correo es obligatorio.';
      var data = new FormData();
      data.append('nombre', this.form.nombre);
      data.append('descripcion', this.form.descripcion);
      if ((_this$insumo3 = this.insumo) !== null && _this$insumo3 !== void 0 && _this$insumo3.id) {
        data.append('_method', 'PUT');
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__["Inertia"].post(route('insumos.update', this.insumo.id), data, {
          forceFormData: true,
          onSuccess: function onSuccess() {
            return _this.$emit('submitted');
          }
        });
      } else {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_0__["Inertia"].post(route('insumos.store'), data, {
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

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Insumos/Index.vue?vue&type=script&lang=js":
/*!******************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/Insumos/Index.vue?vue&type=script&lang=js ***!
  \******************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/Layouts/AppLayout */ "./resources/js/Layouts/AppLayout.vue");
/* harmony import */ var _Components_Insumos_insumosForm_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/Components/Insumos/insumosForm.vue */ "./resources/js/Components/Insumos/insumosForm.vue");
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
    insumos: Array
  },
  components: {
    AppLayout: _Layouts_AppLayout__WEBPACK_IMPORTED_MODULE_0__["default"],
    insumosForm: _Components_Insumos_insumosForm_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  data: function data() {
    return {
      modalAbierto: false,
      insumoActual: null
    };
  },
  methods: {
    abrirModal: function abrirModal() {
      var insumo = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      this.insumoActual = insumo ? _objectSpread({}, insumo) : {
        nombre: '',
        descripcion: ''
      };
      this.modalAbierto = true;
    },
    cerrarModal: function cerrarModal() {
      this.modalAbierto = false;
    },
    eliminar: function eliminar(id) {
      if (confirm('¿Estás seguro de eliminar este insumo?')) {
        _inertiajs_inertia__WEBPACK_IMPORTED_MODULE_2__["Inertia"]["delete"](route('insumos.destroy', id));
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=template&id=f79b14a4":
/*!***************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Insumos/insumosForm.vue?vue&type=template&id=f79b14a4 ***!
  \***************************************************************************************************************************************************************************************************************************************************/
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
    attrs: {
      enctype: "multipart/form-data"
    },
    on: {
      submit: function submit($event) {
        $event.preventDefault();
        return _vm.submit.apply(null, arguments);
      }
    }
  }, [_c("div", [_c("label", {
    staticClass: "block font-medium text-gray-700 mb-1"
  }, [_vm._v("Insumo")]), _vm._v(" "), _c("input", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.form.nombre,
      expression: "form.nombre"
    }],
    staticClass: "w-full px-3 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition",
    attrs: {
      type: "text",
      placeholder: "Ej. Pintura, Tornillo..."
    },
    domProps: {
      value: _vm.form.nombre
    },
    on: {
      input: function input($event) {
        if ($event.target.composing) return;
        _vm.$set(_vm.form, "nombre", $event.target.value);
      }
    }
  }), _vm._v(" "), _vm.errors.nombre ? _c("p", {
    staticClass: "text-red-500 text-sm mt-1"
  }, [_vm._v(_vm._s(_vm.errors.nombre))]) : _vm._e()]), _vm._v(" "), _c("div", [_c("label", {
    staticClass: "block font-medium text-gray-700 mb-1"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("textarea", {
    directives: [{
      name: "model",
      rawName: "v-model",
      value: _vm.form.descripcion,
      expression: "form.descripcion"
    }],
    staticClass: "w-full px-3 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition",
    attrs: {
      rows: "3",
      placeholder: "Descripción del insumo"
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
  }, [_vm._v(_vm._s(_vm.errors.descripcion))]) : _vm._e()]), _vm._v(" "), _c("div", {
    staticClass: "flex justify-end gap-3 pt-2"
  }, [_c("button", {
    staticClass: "px-4 py-2 rounded-lg border bg-white hover:bg-gray-50 transition text-gray-600",
    attrs: {
      type: "button"
    },
    on: {
      click: function click($event) {
        return _vm.$emit("cancel");
      }
    }
  }, [_vm._v("\n      Cancelar\n    ")]), _vm._v(" "), _c("button", {
    staticClass: "px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-sm",
    attrs: {
      type: "submit"
    }
  }, [_vm._v("\n      " + _vm._s(_vm.submitText) + "\n    ")])])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Insumos/Index.vue?vue&type=template&id=7f34e074":
/*!****************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Pages/Insumos/Index.vue?vue&type=template&id=7f34e074 ***!
  \****************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function render() {
  var _vm$insumoActual, _vm$insumoActual2;
  var _vm = this,
    _c = _vm._self._c;
  return _c("app-layout", {
    scopedSlots: _vm._u([{
      key: "header",
      fn: function fn() {
        return [_c("h2", {
          staticClass: "font-semibold text-xl text-gray-800 leading-tight"
        }, [_vm._v("\n       📦 Insumos\n      ")])];
      },
      proxy: true
    }])
  }, [_vm._v(" "), _c("div", {
    staticClass: "py-4 max-w-5xl mx-auto flex justify-between items-center px-4"
  }, [_c("h1", {
    staticClass: "text-xl font-semibold text-gray-700"
  }), _vm._v(" "), _c("button", {
    staticClass: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm transition flex items-center gap-2",
    on: {
      click: function click($event) {
        return _vm.abrirModal();
      }
    }
  }, [_vm._v("\n        ➕ Crear Insumo\n      ")])]), _vm._v(" "), _c("div", {
    staticClass: "max-w-6xl mx-auto p-4 bg-white shadow rounded-xl"
  }, [_c("h1", {
    staticClass: "text-2xl font-semibold mb-4 text-gray-800"
  }, [_vm._v("📦 Listado de Insumos")]), _vm._v(" "), _c("div", {
    staticClass: "overflow-x-auto"
  }, [_c("table", {
    staticClass: "min-w-full text-left border border-gray-200 rounded-xl text-sm text-gray-700"
  }, [_c("thead", {
    staticClass: "bg-gray-100"
  }, [_c("tr", [_c("th", {
    staticClass: "border px-4 py-2 font-semibold"
  }, [_vm._v("Insumo")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 font-semibold"
  }, [_vm._v("Descripción")]), _vm._v(" "), _c("th", {
    staticClass: "border px-4 py-2 font-semibold text-center"
  }, [_vm._v("Acciones")])])]), _vm._v(" "), _c("tbody", [_vm._l(_vm.insumos, function (insumo) {
    return _c("tr", {
      key: insumo.id,
      staticClass: "hover:bg-gray-50 transition duration-150"
    }, [_c("td", {
      staticClass: "border px-4 py-2 font-medium"
    }, [_vm._v(_vm._s(insumo.nombre))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2"
    }, [_vm._v(_vm._s(insumo.descripcion))]), _vm._v(" "), _c("td", {
      staticClass: "border px-4 py-2 text-center"
    }, [_c("div", {
      staticClass: "flex justify-center gap-2"
    }, [_c("button", {
      staticClass: "bg-yellow-500 text-white px-3 py-1 rounded-md text-sm hover:bg-yellow-600 shadow transition",
      on: {
        click: function click($event) {
          return _vm.abrirModal(insumo);
        }
      }
    }, [_vm._v("\n                ✏️ Editar\n              ")]), _vm._v(" "), _c("button", {
      staticClass: "bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 shadow transition",
      on: {
        click: function click($event) {
          return _vm.eliminar(insumo.id);
        }
      }
    }, [_vm._v("\n                🗑️ Eliminar\n              ")])])])]);
  }), _vm._v(" "), _vm.insumos.length === 0 ? _c("tr", [_c("td", {
    staticClass: "text-center py-4 text-gray-500 italic",
    attrs: {
      colspan: "3"
    }
  }, [_vm._v("\n            No hay insumos registrados\n          ")])]) : _vm._e()], 2)])])]), _vm._v(" "), _vm.modalAbierto ? _c("div", {
    staticClass: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
  }, [_c("div", {
    staticClass: "bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative animate-fade-in"
  }, [_c("button", {
    staticClass: "absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl",
    on: {
      click: _vm.cerrarModal
    }
  }, [_vm._v("\n          ✕\n        ")]), _vm._v(" "), _c("h3", {
    staticClass: "text-xl font-semibold text-gray-800 mb-4"
  }, [_vm._v("\n          " + _vm._s((_vm$insumoActual = _vm.insumoActual) !== null && _vm$insumoActual !== void 0 && _vm$insumoActual.id ? "Editar Insumo" : "Nuevo Insumo") + "\n        ")]), _vm._v(" "), _c("insumos-form", {
    attrs: {
      insumo: _vm.insumoActual,
      submitText: (_vm$insumoActual2 = _vm.insumoActual) !== null && _vm$insumoActual2 !== void 0 && _vm$insumoActual2.id ? "Actualizar" : "Guardar"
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

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css":
/*!************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, "input {\n  transition: all 0.2s ease;\n}\r\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--6-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--6-2!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css");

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

/***/ "./resources/js/Components/Insumos/insumosForm.vue":
/*!*********************************************************!*\
  !*** ./resources/js/Components/Insumos/insumosForm.vue ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _insumosForm_vue_vue_type_template_id_f79b14a4__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./insumosForm.vue?vue&type=template&id=f79b14a4 */ "./resources/js/Components/Insumos/insumosForm.vue?vue&type=template&id=f79b14a4");
/* harmony import */ var _insumosForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./insumosForm.vue?vue&type=script&lang=js */ "./resources/js/Components/Insumos/insumosForm.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _insumosForm_vue_vue_type_style_index_0_id_f79b14a4_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css */ "./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _insumosForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _insumosForm_vue_vue_type_template_id_f79b14a4__WEBPACK_IMPORTED_MODULE_0__["render"],
  _insumosForm_vue_vue_type_template_id_f79b14a4__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Components/Insumos/insumosForm.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Components/Insumos/insumosForm.vue?vue&type=script&lang=js":
/*!*********************************************************************************!*\
  !*** ./resources/js/Components/Insumos/insumosForm.vue?vue&type=script&lang=js ***!
  \*********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./insumosForm.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css":
/*!*****************************************************************************************************!*\
  !*** ./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css ***!
  \*****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_style_index_0_id_f79b14a4_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/style-loader!../../../../node_modules/css-loader??ref--6-1!../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../node_modules/postcss-loader/src??ref--6-2!../../../../node_modules/vue-loader/lib??vue-loader-options!./insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=style&index=0&id=f79b14a4&lang=css");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_style_index_0_id_f79b14a4_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_style_index_0_id_f79b14a4_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_style_index_0_id_f79b14a4_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_6_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_6_2_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_style_index_0_id_f79b14a4_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ "./resources/js/Components/Insumos/insumosForm.vue?vue&type=template&id=f79b14a4":
/*!***************************************************************************************!*\
  !*** ./resources/js/Components/Insumos/insumosForm.vue?vue&type=template&id=f79b14a4 ***!
  \***************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_template_id_f79b14a4__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./insumosForm.vue?vue&type=template&id=f79b14a4 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Components/Insumos/insumosForm.vue?vue&type=template&id=f79b14a4");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_template_id_f79b14a4__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_insumosForm_vue_vue_type_template_id_f79b14a4__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/Pages/Insumos/Index.vue":
/*!**********************************************!*\
  !*** ./resources/js/Pages/Insumos/Index.vue ***!
  \**********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_7f34e074__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=7f34e074 */ "./resources/js/Pages/Insumos/Index.vue?vue&type=template&id=7f34e074");
/* harmony import */ var _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js */ "./resources/js/Pages/Insumos/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_7f34e074__WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_7f34e074__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/Pages/Insumos/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/Pages/Insumos/Index.vue?vue&type=script&lang=js":
/*!**********************************************************************!*\
  !*** ./resources/js/Pages/Insumos/Index.vue?vue&type=script&lang=js ***!
  \**********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Insumos/Index.vue?vue&type=script&lang=js");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/Pages/Insumos/Index.vue?vue&type=template&id=7f34e074":
/*!****************************************************************************!*\
  !*** ./resources/js/Pages/Insumos/Index.vue?vue&type=template&id=7f34e074 ***!
  \****************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_7f34e074__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib??ref--4-0!../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??ref--6!../../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=7f34e074 */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/Pages/Insumos/Index.vue?vue&type=template&id=7f34e074");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_7f34e074__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_loaders_templateLoader_js_ref_6_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_7f34e074__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);